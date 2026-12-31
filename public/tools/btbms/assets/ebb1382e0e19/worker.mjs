import createOrdinal from "./engine.mjs";

// A CPU-heavy term must never monopolize the editor's main thread.
try {
  const engine = await createOrdinal();
  self.onmessage = ({ data: { id, bt, input } }) => {
    try {
      const answer = engine.ccall("convert_ordinal", "string", ["number", "string"], [Number(bt), input]);
      self.postMessage({ id, result: JSON.parse(answer) });
    } catch {
      self.postMessage({ id, fatal: "RESOURCE_LIMIT" });
    }
  };
  self.postMessage({ ready: true });
} catch {
  self.postMessage({ fatal: "LOAD" });
}
