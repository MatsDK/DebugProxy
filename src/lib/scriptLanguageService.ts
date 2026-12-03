import ts from "typescript";

// The exact transitive closure of TS lib files needed for `target: ES2022` + `dom` (computed
// from the real lib.*.d.ts triple-slash reference graph, see scriptLanguageService.md notes).
// Loaded as static imports — bundled into the app at build time — rather than fetched at
// runtime via `import.meta.glob`: ~60 separate dev-server requests for these on every app
// launch was unreliable in the WebKitGTK webview this app runs in (intermittent load
// failures), and static imports avoid the runtime network round-trips entirely.
import libDecorators from "typescript/lib/lib.decorators.d.ts?raw";
import libDecoratorsLegacy from "typescript/lib/lib.decorators.legacy.d.ts?raw";
import libDomAsynciterable from "typescript/lib/lib.dom.asynciterable.d.ts?raw";
import libDom from "typescript/lib/lib.dom.d.ts?raw";
import libDomIterable from "typescript/lib/lib.dom.iterable.d.ts?raw";
import libEs2015Collection from "typescript/lib/lib.es2015.collection.d.ts?raw";
import libEs2015Core from "typescript/lib/lib.es2015.core.d.ts?raw";
import libEs2015 from "typescript/lib/lib.es2015.d.ts?raw";
import libEs2015Generator from "typescript/lib/lib.es2015.generator.d.ts?raw";
import libEs2015Iterable from "typescript/lib/lib.es2015.iterable.d.ts?raw";
import libEs2015Promise from "typescript/lib/lib.es2015.promise.d.ts?raw";
import libEs2015Proxy from "typescript/lib/lib.es2015.proxy.d.ts?raw";
import libEs2015Reflect from "typescript/lib/lib.es2015.reflect.d.ts?raw";
import libEs2015Symbol from "typescript/lib/lib.es2015.symbol.d.ts?raw";
import libEs2015SymbolWellknown from "typescript/lib/lib.es2015.symbol.wellknown.d.ts?raw";
import libEs2016ArrayInclude from "typescript/lib/lib.es2016.array.include.d.ts?raw";
import libEs2016 from "typescript/lib/lib.es2016.d.ts?raw";
import libEs2016Intl from "typescript/lib/lib.es2016.intl.d.ts?raw";
import libEs2017 from "typescript/lib/lib.es2017.d.ts?raw";
import libEs2017Date from "typescript/lib/lib.es2017.date.d.ts?raw";
import libEs2017Intl from "typescript/lib/lib.es2017.intl.d.ts?raw";
import libEs2017Object from "typescript/lib/lib.es2017.object.d.ts?raw";
import libEs2017Sharedmemory from "typescript/lib/lib.es2017.sharedmemory.d.ts?raw";
import libEs2017String from "typescript/lib/lib.es2017.string.d.ts?raw";
import libEs2017Typedarrays from "typescript/lib/lib.es2017.typedarrays.d.ts?raw";
import libEs2018Asyncgenerator from "typescript/lib/lib.es2018.asyncgenerator.d.ts?raw";
import libEs2018Asynciterable from "typescript/lib/lib.es2018.asynciterable.d.ts?raw";
import libEs2018 from "typescript/lib/lib.es2018.d.ts?raw";
import libEs2018Intl from "typescript/lib/lib.es2018.intl.d.ts?raw";
import libEs2018Promise from "typescript/lib/lib.es2018.promise.d.ts?raw";
import libEs2018Regexp from "typescript/lib/lib.es2018.regexp.d.ts?raw";
import libEs2019Array from "typescript/lib/lib.es2019.array.d.ts?raw";
import libEs2019 from "typescript/lib/lib.es2019.d.ts?raw";
import libEs2019Intl from "typescript/lib/lib.es2019.intl.d.ts?raw";
import libEs2019Object from "typescript/lib/lib.es2019.object.d.ts?raw";
import libEs2019String from "typescript/lib/lib.es2019.string.d.ts?raw";
import libEs2019Symbol from "typescript/lib/lib.es2019.symbol.d.ts?raw";
import libEs2020Bigint from "typescript/lib/lib.es2020.bigint.d.ts?raw";
import libEs2020 from "typescript/lib/lib.es2020.d.ts?raw";
import libEs2020Date from "typescript/lib/lib.es2020.date.d.ts?raw";
import libEs2020Intl from "typescript/lib/lib.es2020.intl.d.ts?raw";
import libEs2020Number from "typescript/lib/lib.es2020.number.d.ts?raw";
import libEs2020Promise from "typescript/lib/lib.es2020.promise.d.ts?raw";
import libEs2020Sharedmemory from "typescript/lib/lib.es2020.sharedmemory.d.ts?raw";
import libEs2020String from "typescript/lib/lib.es2020.string.d.ts?raw";
import libEs2020SymbolWellknown from "typescript/lib/lib.es2020.symbol.wellknown.d.ts?raw";
import libEs2021 from "typescript/lib/lib.es2021.d.ts?raw";
import libEs2021Intl from "typescript/lib/lib.es2021.intl.d.ts?raw";
import libEs2021Promise from "typescript/lib/lib.es2021.promise.d.ts?raw";
import libEs2021String from "typescript/lib/lib.es2021.string.d.ts?raw";
import libEs2021Weakref from "typescript/lib/lib.es2021.weakref.d.ts?raw";
import libEs2022Array from "typescript/lib/lib.es2022.array.d.ts?raw";
import libEs2022 from "typescript/lib/lib.es2022.d.ts?raw";
import libEs2022Error from "typescript/lib/lib.es2022.error.d.ts?raw";
import libEs2022Intl from "typescript/lib/lib.es2022.intl.d.ts?raw";
import libEs2022Object from "typescript/lib/lib.es2022.object.d.ts?raw";
import libEs2022Regexp from "typescript/lib/lib.es2022.regexp.d.ts?raw";
import libEs2022Sharedmemory from "typescript/lib/lib.es2022.sharedmemory.d.ts?raw";
import libEs2022String from "typescript/lib/lib.es2022.string.d.ts?raw";
import libEs5 from "typescript/lib/lib.es5.d.ts?raw";

const libFiles = new Map<string, string>([
  ["lib.decorators.d.ts", libDecorators],
  ["lib.decorators.legacy.d.ts", libDecoratorsLegacy],
  ["lib.dom.asynciterable.d.ts", libDomAsynciterable],
  ["lib.dom.d.ts", libDom],
  ["lib.dom.iterable.d.ts", libDomIterable],
  ["lib.es2015.collection.d.ts", libEs2015Collection],
  ["lib.es2015.core.d.ts", libEs2015Core],
  ["lib.es2015.d.ts", libEs2015],
  ["lib.es2015.generator.d.ts", libEs2015Generator],
  ["lib.es2015.iterable.d.ts", libEs2015Iterable],
  ["lib.es2015.promise.d.ts", libEs2015Promise],
  ["lib.es2015.proxy.d.ts", libEs2015Proxy],
  ["lib.es2015.reflect.d.ts", libEs2015Reflect],
  ["lib.es2015.symbol.d.ts", libEs2015Symbol],
  ["lib.es2015.symbol.wellknown.d.ts", libEs2015SymbolWellknown],
  ["lib.es2016.array.include.d.ts", libEs2016ArrayInclude],
  ["lib.es2016.d.ts", libEs2016],
  ["lib.es2016.intl.d.ts", libEs2016Intl],
  ["lib.es2017.d.ts", libEs2017],
  ["lib.es2017.date.d.ts", libEs2017Date],
  ["lib.es2017.intl.d.ts", libEs2017Intl],
  ["lib.es2017.object.d.ts", libEs2017Object],
  ["lib.es2017.sharedmemory.d.ts", libEs2017Sharedmemory],
  ["lib.es2017.string.d.ts", libEs2017String],
  ["lib.es2017.typedarrays.d.ts", libEs2017Typedarrays],
  ["lib.es2018.asyncgenerator.d.ts", libEs2018Asyncgenerator],
  ["lib.es2018.asynciterable.d.ts", libEs2018Asynciterable],
  ["lib.es2018.d.ts", libEs2018],
  ["lib.es2018.intl.d.ts", libEs2018Intl],
  ["lib.es2018.promise.d.ts", libEs2018Promise],
  ["lib.es2018.regexp.d.ts", libEs2018Regexp],
  ["lib.es2019.array.d.ts", libEs2019Array],
  ["lib.es2019.d.ts", libEs2019],
  ["lib.es2019.intl.d.ts", libEs2019Intl],
  ["lib.es2019.object.d.ts", libEs2019Object],
  ["lib.es2019.string.d.ts", libEs2019String],
  ["lib.es2019.symbol.d.ts", libEs2019Symbol],
  ["lib.es2020.bigint.d.ts", libEs2020Bigint],
  ["lib.es2020.d.ts", libEs2020],
  ["lib.es2020.date.d.ts", libEs2020Date],
  ["lib.es2020.intl.d.ts", libEs2020Intl],
  ["lib.es2020.number.d.ts", libEs2020Number],
  ["lib.es2020.promise.d.ts", libEs2020Promise],
  ["lib.es2020.sharedmemory.d.ts", libEs2020Sharedmemory],
  ["lib.es2020.string.d.ts", libEs2020String],
  ["lib.es2020.symbol.wellknown.d.ts", libEs2020SymbolWellknown],
  ["lib.es2021.d.ts", libEs2021],
  ["lib.es2021.intl.d.ts", libEs2021Intl],
  ["lib.es2021.promise.d.ts", libEs2021Promise],
  ["lib.es2021.string.d.ts", libEs2021String],
  ["lib.es2021.weakref.d.ts", libEs2021Weakref],
  ["lib.es2022.array.d.ts", libEs2022Array],
  ["lib.es2022.d.ts", libEs2022],
  ["lib.es2022.error.d.ts", libEs2022Error],
  ["lib.es2022.intl.d.ts", libEs2022Intl],
  ["lib.es2022.object.d.ts", libEs2022Object],
  ["lib.es2022.regexp.d.ts", libEs2022Regexp],
  ["lib.es2022.sharedmemory.d.ts", libEs2022Sharedmemory],
  ["lib.es2022.string.d.ts", libEs2022String],
  ["lib.es5.d.ts", libEs5],
]);

// Our own default-lib entry point (rather than trusting the official lib.es2022.full.d.ts
// rollup) so we pull in exactly the ES2022 + DOM chain above — nothing tied to web workers
// or ActiveX scripting host, which that rollup also references and we have no use for.
const DEFAULT_LIB_NAME = "debugproxy-default-lib.d.ts";
const DEFAULT_LIB_SOURCE = `
/// <reference no-default-lib="true" />
/// <reference lib="es2022" />
/// <reference lib="dom" />
/// <reference lib="dom.iterable" />
/// <reference lib="dom.asynciterable" />
`;

// Ambient types describing the `req`/`res` context and `proxy` helper object built at
// runtime in ScriptsState.runScripts(). No import/export here on purpose — this makes it
// a global script (not a module), so every user script sees these names without importing.
const RUNTIME_LIB_NAME = "debugproxy-runtime.d.ts";
const RUNTIME_LIB_SOURCE = `
interface ScriptStore {
  get(key: string): any;
  set(key: string, value: any): void;
  delete(key: string): void;
  has(key: string): boolean;
  clear(): void;
}

interface ScriptProxy {
  /** Log a message, tagged to this request, shown in the Inspector. */
  log(message: any, level?: "info" | "warn" | "error"): void;
  /** Short-circuit the request with a mock response — it never reaches the server. */
  mock(status: number, body?: any, headers?: Record<string, string>): void;
  /** Hold the connection open for \`ms\` milliseconds (capped at 30s). */
  delay(ms: number): Promise<void>;
  /** Drop the request silently; the client receives a 403. */
  drop(): void;
  /** Key-value store persisted across requests and scripts. */
  store: ScriptStore;
  /** Pause and wait for manual edits in the Interceptor UI. */
  breakpoint(): Promise<void>;
}

interface ProxyEventContext {
  readonly id: string;
  readonly script_id: string;
  readonly timestamp: string;
  readonly method: string;
  readonly is_response: boolean;
  uri: string;
  status: number | null;
  readonly url: URL | null;
  readonly contentType: string | null;
  headers: Record<string, string>;
  rawHeaders: [string, string][];
  body: string | null;
  text: string | null;
  raw: Uint8Array | null;
  json: any;
  readonly formData: URLSearchParams | null;
}

type Req = ProxyEventContext;
type Res = ProxyEventContext;
`;

const VIRTUAL_FILE = "script.ts";

const compilerOptions: ts.CompilerOptions = {
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  strict: false,
  noEmit: true,
};

let source = "";
let version = 0;

function setSource(code: string) {
  if (code !== source) {
    source = code;
    version++;
  }
}

function readFile(fileName: string): string | undefined {
  if (fileName === VIRTUAL_FILE) return source;
  if (fileName === RUNTIME_LIB_NAME) return RUNTIME_LIB_SOURCE;
  if (fileName === DEFAULT_LIB_NAME) return DEFAULT_LIB_SOURCE;
  return libFiles.get(fileName.split("/").pop()!);
}

const host: ts.LanguageServiceHost = {
  getScriptFileNames: () => [VIRTUAL_FILE, RUNTIME_LIB_NAME],
  getScriptVersion: (fileName) => (fileName === VIRTUAL_FILE ? String(version) : "1"),
  getScriptSnapshot: (fileName) => {
    const text = readFile(fileName);
    return text !== undefined ? ts.ScriptSnapshot.fromString(text) : undefined;
  },
  getCurrentDirectory: () => "/",
  getCompilationSettings: () => compilerOptions,
  getDefaultLibFileName: () => DEFAULT_LIB_NAME,
  fileExists: (fileName) => readFile(fileName) !== undefined,
  readFile,
  directoryExists: () => true,
  getDirectories: () => [],
};

const languageService = ts.createLanguageService(host, ts.createDocumentRegistry());

export type ScriptDiagnostic = { message: string; line: number; start: number; length: number };

export async function getScriptDiagnostics(code: string): Promise<ScriptDiagnostic[]> {
  setSource(code);
  const diagnostics = [
    ...languageService.getSyntacticDiagnostics(VIRTUAL_FILE),
    ...languageService.getSemanticDiagnostics(VIRTUAL_FILE),
  ];
  return diagnostics.map((d) => ({
    message: ts.flattenDiagnosticMessageText(d.messageText, "\n"),
    line: d.file && d.start !== undefined ? d.file.getLineAndCharacterOfPosition(d.start).line + 1 : 0,
    start: d.start ?? 0,
    length: d.length ?? 1,
  }));
}

export async function getScriptCompletions(code: string, position: number): Promise<ts.CompletionEntry[]> {
  setSource(code);
  const completions = languageService.getCompletionsAtPosition(VIRTUAL_FILE, position, {});
  return completions?.entries ?? [];
}

export type ScriptQuickInfo = { text: string; start: number; length: number };

export async function getScriptQuickInfo(code: string, position: number): Promise<ScriptQuickInfo | null> {
  setSource(code);
  const info = languageService.getQuickInfoAtPosition(VIRTUAL_FILE, position);
  if (!info) return null;

  const signature = ts.displayPartsToString(info.displayParts);
  const docs = ts.displayPartsToString(info.documentation);
  return {
    text: docs ? `${signature}\n\n${docs}` : signature,
    start: info.textSpan.start,
    length: info.textSpan.length,
  };
}

export { ts };
