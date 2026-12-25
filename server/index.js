import "./env.js";
import express from "express";
import compression from "compression";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { readFileSync } from "node:fs";
import apiRouter from "./api.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const isProd = process.env.NODE_ENV === "production";
const port = parseInt(process.env.PORT, 10) || 3000;
const hostname = process.env.HOSTNAME || "0.0.0.0";

const app = express();
app.disable("x-powered-by");

// Security headers — mirrors the next.config.mjs headers() block.
app.use((req, res, next) => {
  res.set("Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload");
  res.set("X-Content-Type-Options", "nosniff");
  res.set("Referrer-Policy", "origin-when-cross-origin");
  res.set("X-Frame-Options", "SAMEORIGIN");
  res.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  next();
});

if (isProd) app.use(compression());

// API routes — same endpoints the forms fetch (/api/contact, /api/reserve, ...).
app.use("/api", express.json({ limit: "1mb" }), apiRouter);

async function createServer() {
  if (isProd) {
    // Serve the built Vite bundle.
    app.use(
      express.static(resolve(root, "dist"), {
        index: false,
        maxAge: "1y",
        immutable: true,
      })
    );
    // SPA fallback: any non-asset GET returns index.html (client router handles the path).
    app.get("*", (req, res) => {
      res.set("Content-Type", "text/html");
      res.send(readFileSync(resolve(root, "dist", "index.html"), "utf-8"));
    });
  } else {
    // Dev: let Vite serve sources + HMR + SPA fallback via middleware mode.
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      root,
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(port, hostname, () => {
    console.log(`\n  GNM ${isProd ? "production" : "dev"} server running:`);
    console.log(`  → http://localhost:${port}\n`);
  });
}

createServer().catch((err) => {
  console.error(err);
  process.exit(1);
});