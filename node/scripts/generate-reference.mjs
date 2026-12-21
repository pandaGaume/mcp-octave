// Build both references from the running slot and the matching Octave installation.
// Run the broker suites first. This command executes one repository example per tool.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { callTool, discoverTools } from "../tests/mcp-july.mjs";
import { cases as scalars } from "../tests/scalars.cases.mjs";
import { cases as matrices } from "../tests/matrices.cases.mjs";
import { cases as statistics } from "../tests/statistics.cases.mjs";
import { cases as numerics } from "../tests/numerics.cases.mjs";

const version = "11.3.0";
const release = "release-" + version.replaceAll(".", "-");
const manual = "https://docs.octave.org/v" + version + "/";
const git = "https://github.com/gnu-octave/octave/blob/" + release + "/";
const root = fileURLToPath(new URL("../../", import.meta.url));
const read = (file) => readFileSync(join(root, file), "utf8");
const { OCTAVE_HOME: home } = process.env;
assert.ok(home, "Set OCTAVE_HOME to the prefix of Octave " + version);
const slug = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const localized = {
    "Solver interfaces": "Interfaces de calcul",
    "Additional numerical operations": "Autres opérations numériques",
    "Matrix estimates and partial spectra": "Estimations matricielles et spectres partiels",
    "Reproducible sampling": "Échantillonnage reproductible",
    "Exponents, roots and logarithms": "Exponentielles, racines et logarithmes",
    "Rounding, signs and scalar parts": "Arrondis, signes et parties scalaires",
    "Complex values from real scalars": "Nombres complexes à partir de réels",
    "Angular conversion and quadrants": "Angles et quadrants",
    "Trigonometry in radians": "Trigonométrie en radians",
    "Trigonometry in degrees": "Trigonométrie en degrés",
    "Hyperbolic functions": "Fonctions hyperboliques",
    "Arithmetic operators": "Opérateurs arithmétiques",
    "Integer arithmetic and combinatorics": "Entiers et combinatoire",
    "Bit operations": "Opérations bit à bit",
    "Geometric coordinate systems": "Systèmes de coordonnées",
    "Airy and Bessel functions": "Fonctions d’Airy et de Bessel",
    "Beta and gamma functions": "Fonctions bêta et gamma",
    "Error functions and special integrals": "Fonctions d’erreur et intégrales spéciales",
    "Real constants and limits": "Constantes et limites numériques",
    "Numeric type conversion": "Conversions numériques",
    "Predicates on finite real doubles": "Prédicats sur les réels finis",
    "Scalar comparisons": "Comparaisons scalaires",
    "Logic and selection": "Logique et sélection",
    "Vector reductions and scans": "Réductions et cumuls",
    "Ordering and searches": "Tri et recherche",
    "Descriptive statistics": "Statistiques descriptives",
    "Scaling, ranks and errors": "Échelles, rangs et erreurs",
    "Sliding windows": "Fenêtres glissantes",
    "Covariance and correlation": "Covariance et corrélation",
    "Discrete and empirical distributions": "Distributions discrètes et empiriques",
    "Set operations and permutations": "Ensembles et permutations",
    "Dimensions and matrix predicates": "Dimensions et prédicats matriciels",
    "Vector operations and matrix arithmetic": "Vecteurs et arithmétique matricielle",
    "Discrete vector calculus": "Calcul vectoriel discret",
    "Rearranging matrices": "Réorganisation de matrices",
    "Matrix constructors and grids": "Construction de matrices et de grilles",
    "Special matrices": "Matrices spéciales",
    "Dense linear algebra": "Algèbre linéaire dense",
    "Factorizations and updates": "Factorisations et mises à jour",
    "Matrix functions": "Fonctions matricielles",
    "Sparse matrices and sparsity patterns": "Matrices creuses et structure des éléments non nuls",
    "Iterative linear solvers": "Solveurs linéaires itératifs",
    "Polynomials": "Polynômes",
    "Interpolation": "Interpolation",
    "Signal processing": "Traitement du signal",
    "Geometry": "Géométrie",
    "Optimization and quadrature": "Optimisation et intégration numérique",
    "Differential equations": "Équations différentielles",
    "Color and image calculations": "Couleurs et traitement d’images",
    "Indexing and vectorization": "Indexation et vectorisation"
};

// These original tools wrap several methods or use a different name from Octave.
const aliases = {
    solve_linear: ["linsolve"], solve_nonlinear: ["fsolve"], find_root: ["fzero"],
    polynomial_roots: ["roots"], eigenvalues: ["eig"], matrix_decompose: ["svd", "qr", "lu"],
    minimize: ["fminbnd", "fminunc"], integrate: ["quadgk"], solve_ode: ["ode45", "ode15s"],
    fft: ["fft", "ifft"], interpolate: ["interp1", "interp2"], info: ["version", "pkg"],
};
const families = new Map();
const examples = new Map();
const original = read("skills/mcp-octave/SKILL.md");
function add(group, name, args) {
    assert.ok(group && localized[group], "Missing chapter for " + name);
    assert.ok(!examples.has(name), "Duplicate " + name);
    if (!families.has(group)) families.set(group, []);
    families.get(group).push(name);
    examples.set(name, args);
}
for (const [, id, args] of original.matchAll(/^### `octave\.(\w+)`\s+`(\{.*\})`/gm)) {
    add("Solver interfaces", id, JSON.parse(args));
}
for (const [file, cases] of Object.entries({ scalars, matrices, statistics, numerics })) {
    let group;
    // The section headings in the native files supply the order. The server owns the schemas.
    for (const line of read("c/cpp/" + file + ".inc").split(/\r?\n/)) {
        const heading = line.match(/^\s*\/\/ (.+)$/);
        if (heading) group = heading[1];
        const id = line.match(/McpFunction\("octave\.(\w+)"\)/)?.[1];
        if (id) add(group, id, cases[id][0]);
    }
}
const native = (id) => aliases[id] ?? [id];
const targets = Array.from(new Set([...examples.keys()].flatMap(native)));
assert.ok(targets.every((name) => /^[A-Za-z]\w*$/.test(name)));
const html = readFileSync(join(home, "share/doc/octave/octave.html/Function-Index.html"), "utf8");
const pages = new Map();
for (const [, page, name] of html.matchAll(/<a href="([^"]+\.html#index-[^"]+)"><code>(\w+)<\/code><\/a>/g)) {
    if (!pages.has(name)) pages.set(name, page);
}

// Resolve .m and compiled functions against the same checkout as the manual.
const program = [
    "assert (strcmp (version (), '" + version + "'));",
    "for name = strsplit ('" + targets.join(" ") + "')",
    '  printf ("%s\\t%s\\n", name{1}, which (name{1}));',
    "endfor",
].join("\n");
const output = execFileSync(join(home, "bin", "octave-cli.exe"), ["-qf", "--no-history"], {
    cwd: root, input: program + "\n", encoding: "utf8", timeout: 120000,
});
const sources = new Map();
for (const line of output.trim().split(/\r?\n/)) {
    const [name, path] = line.split("\t");
    if (!targets.includes(name)) continue;
    const source = path.replaceAll("\\", "/").replace(/^.*\/11\.3\.0\/m\//, "scripts/")
        .replace(/^.*\/([^/]+)\.oct$/, "libinterp/dldfcn/$1.cc");
    assert.match(source, /^(scripts|libinterp)\/[\w./-]+\.(m|cc)$/);
    sources.set(name, source);
}
for (const name of targets) assert.ok(sources.has(name) && pages.has(name), "Missing source for " + name);
const { tools } = await discoverTools();
const catalog = new Map(tools.map((tool) => [tool.name.slice(7), tool]));
assert.deepEqual(tools.map((t) => t.name).sort(), [...examples.keys()].map((id) => "octave." + id).sort());
const results = new Map();
for (const [id, args] of examples) {
    const result = await callTool("octave." + id, args);
    const data = JSON.parse(result.content[0].text);
    assert.deepEqual(result.structuredContent, id === "solve_linear" ? { x: data } : data);
    results.set(id, result.structuredContent);
}
assert.equal(results.get("info").version, version);

function formatType(schema) {
    if (schema.type === "array") {
        const limits = schema.minItems || schema.maxItems
            ? " [" + (schema.minItems ?? 0) + ".." + (schema.maxItems ?? "∞") + "]" : "[]";
        return formatType(schema.items) + limits;
    }
    if (schema.type === "object") return "{ " + Object.entries(schema.properties)
        .map(([name, value]) => name + " " + formatType(value)).join(", ") + " }";
    if (schema.oneOf) return schema.oneOf.map(formatType).join(" / ");
    if (schema.minimum !== undefined) return schema.type + " [" + schema.minimum + ".." + schema.maximum + "]";
    if (schema.minLength) return "string [" + schema.minLength + ".." + schema.maxLength + "]";
    return schema.type;
}

const code = (v) => "`" + v + "`";
const json = (data) => ["```json", JSON.stringify(data), "```"].join("\n");
function write(dir, file, lines) {
    const text = lines.join("\n").trimEnd() + "\n";
    assert.ok(!text.includes(String.fromCharCode(8212)));
    writeFileSync(join(dir, file), text);
}

for (const language of ["en-US", "fr"]) {
    const fr = language === "fr";
    const tr = (en, french) => fr ? french : en;
    const directory = join(root, "docs", language);
    mkdirSync(directory, { recursive: true });
    const grammar = JSON.parse(read("grammars/default/" + tr("en", "fr") + ".json")).tools;
    const other = tr("[Français](../fr/README.md)", "[English](../en-US/README.md)");
    const title = (group) => tr(group, localized[group]);
    const intro = [
        "# " + tr("Octave calculation tools", "Outils de calcul Octave"), "",
        other + " · [mcp-octave](../../README.md) · [GNU Octave " + version + "](" + manual + ")",
        "",
        tr(
            "These " + tools.length + " tools are grouped into " + families.size + " chapters. Each entry contains an example run through the broker, the typed result and links to the Octave manual and the corresponding Git source.",
            "Les " + tools.length + " outils sont regroupés en " + families.size + " chapitres. Chaque fiche présente un appel exécuté via le broker, le résultat typé et les liens vers le manuel et le code source Git d’Octave."
        ), "",
        "## " + tr("First call", "Premier appel"), "",
        tr(
            "Use the dedicated endpoint " + code("http://127.0.0.1:3000/mcp-octave/mcp") + ". Request " + code("tools/list") + " once and choose the exact name. Send this object as the params of " + code("tools/call") + ".",
            "Utiliser le point d’accès dédié " + code("http://127.0.0.1:3000/mcp-octave/mcp") + ". Lire " + code("tools/list") + " une fois et choisir le nom exact. Envoyer cet objet dans les paramètres de " + code("tools/call") + "."
        ), "", json({name: "octave.det", arguments: examples.get("det")}), "",
        tr("The result in ", "Le résultat dans ") + code("structuredContent") + tr(" is ", " est ") +
            code(JSON.stringify(results.get("det"))) + ". " + tr(
            "Check JSON-RPC errors and the tool flag " + code("isError") + " before reading the result.",
            "Vérifier les erreurs JSON-RPC et le champ " + code("isError") + " de l’outil avant de lire le résultat."
        ), "",
        tr(
            "For classic MCP, initialize the connection and retain the Mcp-Session-Id header. MCP 2026-07-28 carries the version and client metadata in each request. See the [client](../../node/tests/mcp-july.mjs) and [classic test](../../node/tests/legacy-broker.mjs).",
            "En MCP classique, initialiser la connexion et conserver l’en-tête Mcp-Session-Id. Avec MCP 2026-07-28, chaque requête contient la version et les métadonnées du client. Voir le [client](../../node/tests/mcp-july.mjs) et le [test classique](../../node/tests/legacy-broker.mjs)."
        ), "",
        "## " + tr("Reading the contracts", "Lire les contrats"), "",
        tr(
            "- Numbers are finite. A vector is a flat array. A matrix contains rows of equal length. Each pair of brackets denotes an array dimension, with its inclusive size bounds when given. Integer bounds apply to the value itself.",
            "- Les nombres sont finis. Un vecteur est un tableau plat. Une matrice contient des lignes de même longueur. Chaque paire de crochets représente une dimension, avec ses bornes inclusives lorsqu’elles sont précisées. Pour un entier, les bornes portent sur sa valeur."
        ),
        tr(
            "- Array indices normally start at 1. Complex outputs have matching real and imaginary arrays. Sparse inputs use dense JSON rows converted before the call. A calculation result has a 60 KiB limit.",
            "- Les indices de tableau commencent en général à 1. Les sorties complexes séparent les tableaux réel et imaginaire. Les entrées creuses sont transmises par lignes denses en JSON puis converties avant l’appel. Un résultat est limité à 60 Kio."
        ),
        tr(
            "- All methods are read-only and stateless. The numerical results assume a fixed environment. Installed packages and versions can change the result of " + code("octave.info") + ". Small floating-point differences or different factorizations can be valid.",
            "- Les méthodes sont en lecture seule et sans état. Les calculs supposent un environnement numérique fixe. Les versions et paquets installés peuvent modifier le résultat de " + code("octave.info") + ". De faibles écarts numériques ou des factorisations différentes peuvent être valides."
        ),
        tr(
            "- Use the specific signature shown for each tool. The scope is deterministic numerical computation in the core installation. Sampling requires an explicit seed. Generator settings, interactive graphics, file and device operations, arbitrary callbacks and optional package APIs are outside this catalog.",
            "- Utiliser la signature indiquée pour chaque outil. Le catalogue couvre le calcul numérique déterministe du cœur d’Octave. Les tirages nécessitent une graine explicite. Les réglages des générateurs, les graphiques interactifs, les fichiers et périphériques, les fonctions de rappel libres et les API des paquets facultatifs restent hors catalogue."
        ),
        tr(
            "- Expressions follow the [restricted formula grammar](../../skills/mcp-octave/SKILL.md). The [manual index](" + manual + "Function-Index.html) also documents other overloads. Source links point to the [versioned Git mirror](" + git + "doc/interpreter/octave.texi).",
            "- Les expressions suivent la [grammaire de formules restreinte](../../skills/fr/mcp-octave/SKILL.md). L’[index officiel](" + manual + "Function-Index.html) décrit aussi d’autres signatures. Les liens de code pointent vers le [miroir Git versionné](" + git + "doc/interpreter/octave.texi)."
        ), "",
        "## " + tr("Chapters", "Chapitres"), "",
        tr("| Family | Tools | Examples |", "| Famille | Outils | Exemples |"), "| --- | ---: | --- |",
    ];
    const alphabetical = [];
    for (const [group, ids] of families) {
        const file = slug(group) + ".md";
        const label = title(group);
        const link = (id, path = "") => "[" + code(id) + "](" + path + "#octave" + id + ")";
        intro.push("| [" + label + "](" + file + ") | " + ids.length + " | " +
            ids.slice(0, 3).map((id) => link(id, file)).join(", ") + " |");
        const lines = [
            "# " + label, "", "[Index](README.md) · [" + tr("Français", "English") + "](../" +
                tr("fr", "en-US") + "/" + file + ")", "", ids.map((id) => link(id)).join(" · "), "",
        ];
        for (const id of ids) {
            const { name, inputSchema: input, outputSchema: output } = catalog.get(id);
            const words = grammar[name];
            alphabetical.push([id, link(id, file)]);
            const references = native(id).map((fn) =>
                "[" + fn + "](" + manual + pages.get(fn) + ") ([Git](" + git + sources.get(fn) + "))");
            lines.push("## " + name, "", "**" + words.title + "**", "");
            if (words.description !== words.title + ".") lines.push(words.description, "");
            lines.push("GNU Octave " + version + " · " + references.join(" · "), "");
            if (Object.keys(input.properties).length) {
                lines.push(tr("| Argument | Type | Required | Meaning |", "| Paramètre | Type | Requis | Rôle |"), "| --- | --- | --- | --- |");
                for (const [key, spec] of Object.entries(input.properties)) {
                    const choices = spec.enum ? " " + spec.enum.map(code).join(", ") : "";
                    const required = input.required.includes(key) ? tr("Yes", "Oui") : tr("No", "Non");
                    lines.push("| " + code(key) + " | " + code(formatType(spec)) + " | " + required + " | " +
                        words.properties[key].replaceAll("|", "\\|") + choices + " |");
                }
                lines.push("");
            } else lines.push(tr("No arguments.", "Aucun paramètre."), "");
            if (input.oneOf) lines.push(tr("Supply exactly one of ", "Indiquer exactement un des paramètres ") +
                input.oneOf.flatMap((branch) => branch.required).map(code).join(", ") + ".", "");
            if (input.dependentRequired) lines.push(tr("Supply these together", "Paramètres à fournir ensemble") +
                " · " + Object.keys(input.dependentRequired).map(code).join(", ") + ".", "");
            const groups = output.oneOf?.map((b) => b.required) ?? [output.required];
            lines.push("**" + tr("Output", "Sortie") + "** · " + groups.map((fields) =>
                fields.map((key) => code(key + " " + formatType(output.properties[key]))).join(", ")
            ).join(tr(" or ", " ou ")), "");
            if (id === "arch_test") lines.push(tr(
                "The null hypothesis is constant conditional variance. The slot accepts the autoregressive signature. Its [adapter](../../c/cpp/octave/mcp_octave_adapter.m) uses the least-squares projection of the scaled squared residuals and the upper regularized gamma function for the chi-square tail. This avoids loading the statistics package in the shared interpreter. The [broker tests](../../node/tests/catalog-broker.mjs) compare six cases with arch_test and statistics 1.8.3.",
                "L’hypothèse nulle est la constance de la variance conditionnelle. Le slot accepte la signature autorégressive. Son [adaptateur](../../c/cpp/octave/mcp_octave_adapter.m) utilise la projection aux moindres carrés des résidus au carré normalisés et la fonction gamma incomplète supérieure régularisée pour la probabilité de queue du khi-deux. Le paquet statistics reste déchargé dans l’interpréteur partagé. Les [tests du broker](../../node/tests/catalog-broker.mjs) comparent six cas à arch_test avec statistics 1.8.3."), "");
            if (id === "arch_rnd") lines.push(tr(
                "GNU Octave 11.3.0 reuses the requested length as a loop index in arch_rnd. The [slot adapter](../../c/cpp/octave/mcp_octave_adapter.m) evaluates the documented recurrence with Octave's seeded normal generator. The first entries of a and b are the variance and mean intercepts. The remaining entries start at lag one. The result always has n samples.",
                "Dans GNU Octave 11.3.0, arch_rnd réutilise la longueur demandée comme indice de boucle. L’[adaptateur du slot](../../c/cpp/octave/mcp_octave_adapter.m) applique la récurrence du manuel avec le générateur normal d’Octave et la graine fournie. Les premiers éléments de a et b sont les constantes de variance et de moyenne. Les coefficients suivants commencent au retard un. La sortie contient toujours n échantillons."), "");
            if (id === "solve_linear") lines.push(tr(
                "The original text response keeps the flat solution vector.",
                "La réponse textuelle historique conserve le vecteur solution à plat."), "");
            if (id === "matrix_decompose") lines.push("SVD → U, S, V · QR → Q, R · LU → L, U, P", "");
            lines.push("**" + tr("Example", "Exemple") + "** · " + code("tools/call"), "",
                json({ name, arguments: examples.get(id) }), "", "**" + tr("Result", "Résultat") + "** · " +
                code("structuredContent"), "", json(results.get(id)), "");
        }
        write(directory, file, lines);
    }
    intro.push("", "## " + tr("Coverage and limits", "Couverture et limites"), "",
        tr(
            "Sampling uses a request-local seed. The engine restores its generator states on success and on failure. Matrix estimates and partial spectra use a fixed initialization. Repeatability assumes the same GNU Octave build and numerical libraries.",
            "La graine de tirage est propre à l’appel. Le moteur restaure les états des générateurs en cas de réussite comme en cas d’erreur. Les estimateurs matriciels et les spectres partiels ont une initialisation fixe. La reproductibilité suppose les mêmes versions d’Octave et des bibliothèques numériques."
        ), "",
        tr(
            "The 11.3.0 implementation of [diffpara](" + git + "scripts/signal/diffpara.m) overwrites the input series before computing its periodogram. It failed on the test series with invalid dimensions and indexing. This estimator is excluded.",
            "Dans Octave 11.3.0, [diffpara](" + git + "scripts/signal/diffpara.m) écrase la série fournie avant le calcul du périodogramme. Les essais ont échoué sur des erreurs de dimensions et d’indices. Cet estimateur reste exclu."
        ));
    intro.push("", "## " + tr("Alphabetical index", "Index alphabétique"), "");
    for (const letter of "abcdefghijklmnopqrstuvwxyz") {
        const links = alphabetical.filter(([id]) => id.toLowerCase().startsWith(letter))
            .sort(([x], [y]) => x.localeCompare(y, "en")).map(([, link]) => link);
        if (links.length) intro.push("**" + letter.toUpperCase() + "** · " + links.join(" · "), "");
    }
    write(directory, "README.md", intro);
    console.log(language, catalog.size, "tools in", families.size, "chapters");
}
