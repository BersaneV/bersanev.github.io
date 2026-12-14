import {
  cpSync,
  readFileSync,
  writeFileSync,
  mkdirSync,
  rmSync,
  existsSync,
} from "node:fs";
const dest = "dist/web/browser";
if (!existsSync(dest + "/index.html")) throw Error("Build first");
const html = readFileSync(dest + "/index.html", "utf8");
const pages = {
  "": ["Victor Bersane Jasaitis · Full Stack .NET & Applied AI", "play"],
  "projects/enterprise-genai-gateway": [
    "Enterprise GenAI Gateway · Strands Agents e MCP",
    "gateway",
  ],
  "projects/genai-docs-assistant": [
    "GenAI Docs Assistant · Busca híbrida em .NET",
    "rag",
  ],
  "projects/harmony": ["Harmony · WebRTC", "harmony"],
  research: ["Pesquisa aplicada · Experimentos de recuperação", "rag"],
  engineering: ["Decisões de arquitetura", "gateway"],
  articles: ["Artigos de engenharia", "gateway"],
  playground: [
    "AI Playground · Explore 22 perguntas e simule uma aprovação",
    "play",
  ],
};
for (const [route, [title, card]] of Object.entries(pages)) {
  mkdirSync(dest + "/" + route, { recursive: true });
  const meta =
    '<meta property="og:title" content="' +
    title +
    '"><meta property="og:type" content="website"><meta property="og:image" content="https://bersanev.github.io/' +
    card +
    '-card.png"><meta property="og:url" content="https://bersanev.github.io/' +
    (route ? route + "/" : "") +
    '">';
  writeFileSync(
    dest + "/" + route + "/index.html",
    html.replace(/<title>.*?<\/title>/, "<title>" + title + "</title>" + meta),
  );
}
writeFileSync(dest + "/.nojekyll", "");
rmSync("docs", { recursive: true, force: true });
cpSync(dest, "docs", { recursive: true });
