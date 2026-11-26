// The Comment Above the Code — make.fun entry.
// One line of legacy-code gallows humour, written to <output>/entry.txt.

const ENTRY =
  "// Do not fix the bug on line 42. It is load-bearing: it cancels out the bug on line 87, and together they run production.";

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${ENTRY.length}`);
}

const outDir = Deno.env.get("MAKEFUN_OUTPUT_DIR") ?? "/output";
Deno.mkdirSync(outDir, { recursive: true });
Deno.writeTextFileSync(`${outDir}/entry.txt`, ENTRY);
