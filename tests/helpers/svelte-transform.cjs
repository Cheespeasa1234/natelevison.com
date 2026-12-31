// Lets jest load .svelte files, and Svelte's own code, which jest can't read as is.
const { compile } = require("svelte/compiler");
const ts = require("typescript");

module.exports = {
    process(source, filename) {
        if (filename.endsWith(".svelte")) {
            source = compile(source, { filename, generate: "client", css: "injected", dev: false, warningFilter: () => false }).js.code;
        }
        const { outputText } = ts.transpileModule(source, {
            fileName: filename.replace(/\.svelte$/, ".js"),
            compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, allowJs: true, esModuleInterop: true },
        });
        return { code: outputText };
    },
};
