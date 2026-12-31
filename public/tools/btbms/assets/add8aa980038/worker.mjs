import createOrdinal from "./engine.mjs";

// A CPU-heavy term must never monopolize the editor's main thread.
try {
  const engine = await createOrdinal();
  self.onmessage = ({ data: { id, bt, input } }) => {
    try {
      const answer = engine.ccall("convert_ordinal", "string", ["number", "string"], [Number(bt), input]);
      const result = JSON.parse(answer);
      // A raw Y word can have a mountain even when the native return
      // check rejects conversion. Do not turn a partial plot into a result.
      let mountain = null;
      if (result.ok || (!bt && /^(Y_BOUND|Y_INVALID|RESOURCE_LIMIT|CHECK_FAILED)/.test(result.error))) {
        try {
          const diagram = engine.ccall(
            "build_mountain",
            "string",
            ["string"],
            [result.ok ? result.y : input],
          );
          const data = JSON.parse(diagram);
          if (data.ok && data.columns.length) mountain = data;
        } catch {
          // A drawing budget must not silently discard the converted term.
          mountain = null;
        }
      }
      self.postMessage({ id, result, mountain });
    } catch {
      self.postMessage({ id, fatal: "RESOURCE_LIMIT" });
    }
  };
  self.postMessage({ ready: true });
} catch {
  self.postMessage({ fatal: "LOAD" });
}
