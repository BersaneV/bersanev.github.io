# Victor Bersane Jasaitis

Bilingual Angular portfolio. Use Node 24, run `npm ci` and `npm start`. Build with `npm run build`. GitHub Pages serves the static files in docs. All examples come from the linked independent repositories. The walkthrough uses screenshots of simulated API states and separate local Ollama timings.

## Case studies and replay

After `npm run build`, run `node publish.mjs` to refresh the generated docs directory and the seven subpages. GitHub Pages uses docs on main. Use ?lang=en on each route to read the English version.

The playground uses the [22 recorded cases](https://github.com/BersaneV/genai-docs-assistant/blob/4dcc789/data/extended/citations.json) and an offline export of the top four scored passages from the same .NET retrieval implementation on those questions. In the comparison tool, the export used cases 79–100, retained each title, chunk text and score before cutoff, and applied each recorded strict threshold. It checked every Qwen3 hybrid source list against the citation trial. The displayed translations are labels. The queries, source text and Granite answers remain in English. No inference service or external ticket system is connected.

[Gateway](https://bersanev.github.io/projects/enterprise-genai-gateway/) · [RAG](https://bersanev.github.io/projects/genai-docs-assistant/) · [Harmony](https://bersanev.github.io/projects/harmony/) · [Playground](https://bersanev.github.io/playground/)
