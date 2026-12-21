import esbuild from "../../graph-engine/node/node_modules/esbuild/lib/main.js";

// Studio loads a classic script and provides its own graph runtime.
await esbuild.build({
    entryPoints: ["src/index.ts"],
    bundle: true,
    format: "iife",
    globalName: "CmsOctave",
    platform: "browser",
    target: "es2022",
    outfile: "dist/cms-octave.js",
});
