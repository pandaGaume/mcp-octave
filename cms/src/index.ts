import type { createCalculationNodeType, ICalculationMethod, ICalculationPort, IPlugin } from "@cyanmycelium/graph-node-authoring";
import { createOctaveClient, type IOctaveClient, type IOctaveTool } from "./client.js";

export { createOctaveClient, type IOctaveClient, type IOctaveTool };

interface ISchema {
    type?: string;
    items?: ISchema;
    minItems?: number;
    maxItems?: number;
    properties?: Record<string, ISchema>;
    required?: readonly string[];
    additionalProperties?: boolean;
    maxProperties?: number;
    oneOf?: readonly ISchema[];
}

function port(slot: string, schema: ISchema, optional: boolean): ICalculationPort {
    const { type, items, oneOf } = schema;
    const channelType = type === "number" || type === "integer" ? "float"
        : type === "array" && items?.type === "array" ? "matrix"
        : type ?? (oneOf ? "union" : "any");
    return { slot, type: channelType, optional, schema };
}

function signature(tool: IOctaveTool) {
    const input = tool.inputSchema as ISchema;
    const output = tool.outputSchema as ISchema;
    if (input?.type !== "object" || output?.type !== "object") {
        throw new Error("Missing Octave object schemas for " + tool.name);
    }
    const inputs = Object.entries(input.properties ?? {}).map(
        ([slot, schema]) => port(slot, schema, !input.required?.includes(slot))
    );
    // A single required property wraps the value for MCP. Preserve all fields of composite results.
    const fields = Object.keys(output.properties ?? {});
    const field = fields.length === 1 && output.required?.includes(fields[0]!) ? fields[0] : undefined;
    const result = field === undefined ? output : output.properties![field]!;
    const method: ICalculationMethod = { name: tool.name, inputs, output: port("result", result, false) };
    return { method, output, field };
}

// oneOf adds a constraint to the parent. A branch may only restrict the set of object keys.
function matches(schema: ISchema, value: unknown): boolean {
    if (schema.oneOf && schema.oneOf.filter((variant) => matches(variant, value)).length !== 1) return false;
    switch (schema.type) {
        case "number": return Number.isFinite(value);
        case "integer": return Number.isInteger(value);
        case "array": return Array.isArray(value) &&
            (schema.minItems === undefined || value.length >= schema.minItems) &&
            (schema.maxItems === undefined || value.length <= schema.maxItems) &&
            (!schema.items || value.every((v) => matches(schema.items!, v)));
        case "object":
        case undefined: {
            // Object keywords only apply to objects. A type-less alternative can rely on the parent type.
            if (value === null || typeof value !== "object" || Array.isArray(value)) return schema.type === undefined;
            const properties = schema.properties ?? {};
            const keys = Object.keys(value);
            if (schema.maxProperties !== undefined && keys.length > schema.maxProperties) return false;
            if (schema.additionalProperties === false && keys.some((key) => !Object.hasOwn(properties, key))) return false;
            return (schema.required ?? []).every((key) => Object.hasOwn(value, key)) &&
                Object.entries(properties).every(([key, child]) =>
                    !Object.hasOwn(value, key) || matches(child, (value as Record<string, unknown>)[key]));
        }
        default: return typeof value === schema.type;
    }
}

type NodeFactory = typeof createCalculationNodeType;

function studioFactory(): NodeFactory {
    const host = globalThis as typeof globalThis & { SpikypandaCore?: { createCalculationNodeType?: NodeFactory } };
    const factory = host.SpikypandaCore?.createCalculationNodeType;
    if (!factory) throw new Error("Studio must expose createCalculationNodeType from graph-node-authoring");
    return factory;
}

/** Register one dynamic Octave node against the host graph runtime and an existing MCP client. */
export function createOctavePlugin(client: IOctaveClient, createType: NodeFactory = studioFactory()): IPlugin {
    return {
        async activate({ nodes }) {
            const signatures = (await client.listTools()).filter((tool) => tool.name.startsWith("octave.")).map(signature);
            if (!signatures.length) throw new Error("No Octave tools were found on the configured slot");
            const byName = new Map(signatures.map((s) => [s.method.name, s]));
            const methods = signatures.map((s) => s.method);
            const OctaveNode = createType(methods, async ({ name }, args) => {
                const { field, output } = byName.get(name)!;
                const reply = await client.callTool(name, args);
                if (reply.isError) {
                    const message = reply.content?.find((item) => item.type === "text")?.text;
                    throw new Error(name + ": " + (message || "Octave calculation failed"));
                }
                const value = reply.structuredContent;
                if (!matches(output, value)) throw new Error(name + " returned invalid structuredContent");
                return field === undefined ? value : (value as Record<string, unknown>)[field];
            });
            nodes.register("Math.Octave:calculate", (config) =>
                new OctaveNode(typeof config?.functionName === "string" ? config.functionName : undefined), {
                category: "Math.Octave",
                label: "Octave",
                inputPorts: methods[0]!.inputs,
                outputPorts: [methods[0]!.output],
            });
        },
    };
}

/** Browser loader entry point, using a slot served through the same origin as Studio. */
const plugin: IPlugin = {
    activate: (context) => createOctavePlugin(createOctaveClient()).activate(context),
};
export default plugin;
