// Run with Node 22+ using "node server.js". No packages required.
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const files = new Map([
  ["/index.html", "text/html"],
  ["/style.css", "text/css"],
  ["/script.js", "text/javascript"],
]);
const port = 3000;
const allowed = new Set(["localhost:3000", "127.0.0.1:3000"]);
http
  .createServer(async (req, res) => {
    const json = (status, data) => {
      res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify(data));
    };
    const route = req.url.split("?")[0];
    if (!allowed.has(req.headers.host)) return json(403, { error: "Local access only" });
    if (req.method === "GET") {
      if (route === "/api/test") return json(200, { message: "BrightRoute AI is running." });
      const file = route === "/" ? "/index.html" : route;
      if (!files.has(file)) return json(404, { error: "Unknown page" });
      return fs.readFile(path.join(__dirname, file.slice(1)), (error, data) => {
        if (error) return json(404, { error: "File missing" });
        res.writeHead(200, {
          "Content-Type": files.get(file) + "; charset=utf-8",
          "Cache-Control": "no-cache",
        });
        res.end(data);
      });
    }
    if (req.method !== "POST" || route !== "/api/explain") return json(404, { error: "Unknown route" });
    if (
      req.headers.origin !== "http://" + req.headers.host ||
      req.headers["content-type"] !== "application/json"
    )
      return json(403, { error: "Use the local site" });
    const controller = new AbortController();
    res.on("close", () => controller.abort());
    try {
      let body = "";
      req.setEncoding("utf8");
      for await (const part of req) {
        body += part;
        if (body.length > 8000) return json(413, { error: "Too large" });
      }
      const { passage, prompt, answer, why } = JSON.parse(body);
      if (![passage, prompt, answer, why].every((v) => typeof v === "string"))
        return json(400, { error: "Invalid question" });
      const result = await fetch("http://127.0.0.1:11434/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(60000)]),
        body: JSON.stringify({
          model: "qwen2.5:3b",
          stream: false,
          options: { temperature: 0.15, num_predict: 220 },
          system:
            "Explain the supplied reasoning in simpler language in three short sentences. Keep the supplied answer. Use plain text without option letters or LaTeX.",
          prompt: JSON.stringify({ passage, prompt, answer, why }),
        }),
      });
      if (!result.ok) throw Error();
      const data = await result.json();
      if (!data.response?.trim()) throw Error();
      json(200, { tip: data.response.trim() });
    } catch {
      if (!res.destroyed) json(503, { error: "Local explanation unavailable" });
    }
  })
  .listen(port, "127.0.0.1", () => console.log("Open http://127.0.0.1:3000"));
