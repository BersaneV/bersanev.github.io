import { cases, chunks } from "./replays";
import { studies } from "./studies";
import { Component, signal } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
@Component({ selector: "app-root", templateUrl: "./profile.html" })
class Profile {
  page = location.pathname.replace(/\/index\.html$/, "").replace(/\/$/, "");
  en = signal(new URLSearchParams(location.search).get("lang") === "en");
  studies = studies;
  current = studies.find((x) => this.page === "/projects/" + x.slug);
  step = signal(0);
  cases = cases;
  chunks = chunks;
  q = signal(0);
  model = signal(1);
  hybrid = signal(true);
  decision = signal(0);
  get replay() {
    return this.cases[this.q()];
  }
  get ranking() {
    return this.replay.variants[this.model() * 2 + Number(this.hybrid())];
  }
  get accepted() {
    return this.ranking.hits.filter((h) => h.ok);
  }
  text(a: string[]) {
    return a[this.en() ? 1 : 0];
  }
  link(path: string, hash = "") {
    return path + (this.en() ? "?lang=en" : "") + hash;
  }
  contact = "https://www.linkedin.com/in/victor-bersane/";
  get project() {
    return this.projects[studies.indexOf(this.current!)];
  }
  get isHome() {
    return this.page === "";
  }
  constructor() {
    this.lang(this.en());
    if (location.hash)
      requestAnimationFrame(() =>
        document.getElementById(location.hash.slice(1))?.scrollIntoView(),
      );
  }
  lang(v: boolean) {
    this.en.set(v);
    document.documentElement.lang = v ? "en" : "pt-BR";
    const title = this.current
      ? this.text(this.current.title)
      : this.page.slice(1) || "Full Stack .NET & Applied AI";
    document.title = title + " | Victor Bersane Jasaitis";
    history.replaceState(
      null,
      "",
      location.pathname + (v ? "?lang=en" : "") + location.hash,
    );
  }
  tr(pt: string, en: string) {
    return this.en() ? en : pt;
  }
  git = "https://github.com/BersaneV/";
  models = [
    {
      name: "Qwen3",
      results: [
        { mode: "Vector", hits: 51, top: 51, no: 10, ms: 19.92 },
        { mode: "Hybrid", hits: 53, top: 53, no: 10, ms: 20.88 },
        { mode: "HybridReranked", hits: 53, top: 53, no: 10, ms: 20.34 },
      ],
    },
    {
      name: "MXBAI",
      results: [
        { mode: "Vector", hits: 45, top: 49, no: 10, ms: 36.26 },
        { mode: "Hybrid", hits: 51, top: 51, no: 10, ms: 38.5 },
        { mode: "HybridReranked", hits: 51, top: 51, no: 10, ms: 37.97 },
      ],
    },
    {
      name: "Local",
      results: [
        { mode: "Vector", hits: 39, top: 40, no: 10, ms: 2.39 },
        { mode: "Hybrid", hits: 51, top: 53, no: 9, ms: 4.31 },
        { mode: "HybridReranked", hits: 51, top: 53, no: 9, ms: 4.84 },
      ],
    },
  ];
  selected = signal(this.models[0]);
  runs = [
    { size: 400, hits: 73, refusals: 14, rank: 0.91 },
    { size: 800, hits: 71, refusals: 19, rank: 0.87 },
    { size: 1200, hits: 66, refusals: 18, rank: 0.827 },
  ];
  choice = signal(this.runs[1]);
  flows = [
    { count: 3, total: 3, time: 102.4, tickets: 3 },
    { count: 3, total: 3, time: 98.7, tickets: 0 },
  ];
  lessons = [
    [
      "Um controle negativo útil altera uma regra por vez. Se a suíte falha por configuração, ainda falta demonstrar que a asserção detectou a mudança.",
      "Change one rule per negative control. A setup failure does not demonstrate that the assertion caught the change.",
    ],
    [
      "Mantenho a sobreposição fixa em 120 caracteres. Ao comparar estratégias, conto recusas separadamente dos acertos e verifico os casos que mudaram de categoria.",
      "I keep overlap fixed at 120 characters. I count abstentions separately and inspect the cases that changed categories.",
    ],
    [
      "Se o usuário recusa, verifico também o estado persistido. Um texto de confirmação sozinho não comprova o efeito de uma ferramenta.",
      "When a user declines, I check persistent state too. A confirmation message alone cannot prove the effect of a tool.",
    ],
    [
      "Na rodada de Linux, um receptor anterior ficou abaixo do mínimo de 12 FPS. Comparar cada receptor separadamente evitou esconder o problema na média.",
      "In a previous Linux run one viewer fell below the 12 FPS floor. Looking at each viewer kept that failure from disappearing into the mean.",
    ],
    [
      "O caso 86 do assistente RAG mostra a falha oposta. A resposta estava na biblioteca, mas o filtro descartou o trecho antes da geração.",
      "Case 86 in the RAG assistant shows the opposite failure. The answer was in the library, but the cutoff excluded the passage before generation.",
    ],
    [
      "Uma chamada com falha entra na taxa de erros. A média de latência considera os sucessos. Uso os dois sinais para evitar favorecer um modelo rápido que falha com frequência.",
      "Failures count towards the error rate. Average latency covers successes. I use both signals to avoid favouring a fast model that often fails.",
    ],
  ];
  notes = [
    [
      "Como reviso código de agentes",
      "Reviewing agent-written code",
      "Antes da implementação, defino um exemplo que deve passar e outro que deve falhar. Se a regra for removida e ambos continuarem verdes, o teste deixou de distinguir os comportamentos. O Gateway registra 38 alterações controladas que os testes detectaram.",
      "I specify a passing case and a failing one before implementation. If removing a rule leaves both green, the test misses the distinction. The Gateway records 38 controlled changes caught by the tests.",
      "enterprise-genai-gateway/blob/main/evals/reports/slice-04/oracle-mutations.md",
    ],
    [
      "Quando encontrar mais fontes piora as recusas",
      "When better retrieval hurts refusals",
      "Com dez documentos e 100 perguntas, reduzir os trechos de 800 para 400 caracteres aumentou os acertos entre os quatro primeiros de 71 para 73 em 78. Mas as recusas corretas caíram de 19 para 14 em 22. Mantive 800 como padrão.",
      "Across ten documents and 100 questions, shrinking chunks from 800 to 400 characters improved top-four hits from 71 to 73 out of 78. Correct refusals fell from 19 to 14 out of 22. I retained the 800-character default.",
      "genai-docs-assistant/tree/main/data/extended",
    ],
    [
      "Aprovar ou recusar um chamado",
      "Approving or declining a ticket",
      "O supervisor interrompe a execução antes de criar um chamado. Comparei a contagem antes e depois da decisão. Em três aprovações houve um novo chamado por execução. Em três recusas a contagem permaneceu igual.",
      "The supervisor pauses before ticket creation. I compared counts before and after each decision. Three approvals added one ticket each. Three denials left the count unchanged.",
      "enterprise-genai-gateway/blob/main/evals/reports/slice-04/demo-results.json",
    ],
    [
      "A meta de FPS e a taxa observada",
      "Target and observed frame rates",
      "Em uma chamada com oito clientes, um transmitiu e sete receberam a tela. Medi o resultado no receptor. O alvo era 30 FPS em 720p e os clientes exibiram entre 28,96 e 28,98. A resolução sozinha esconderia essa diferença.",
      "In an eight-client call, one client shared a screen and seven received it. I measured displayed frames on the receivers. At 720p the target was 30 FPS and the actual range was 28.96–28.98. Resolution alone would hide that difference.",
      "Harmony/blob/main/docs/EXE-WAN-0.4.2.md",
    ],
    [
      "Por que uma citação pode enganar",
      "Why a citation can mislead",
      "No ensaio do Gateway, o pesquisador encontrou uma norma de revisão de acesso e deixou de consultar a norma esperada. O fluxo respeitou as decisões humanas. Avaliar a fonte correta exige comparar a afirmação com o trecho citado.",
      "In the Gateway trial, the researcher found an access review standard and missed the intended policy. The workflow still respected the human decisions. Checking correctness requires comparing each claim with the cited passage.",
      "enterprise-genai-gateway/blob/main/evals/reports/slice-04/README.md",
    ],
    [
      "Roteamento com poucas amostras",
      "Routing with sparse data",
      "O roteador considera modelos permitidos com amostras suficientes e taxa de erro aceitável. A latência média considera sucessos. Por isso verifico também as falhas antes de escolher o modelo mais rápido. Sem candidato elegível, a política usa o padrão permitido.",
      "The router considers allowed models with sufficient samples and an acceptable error rate. Mean latency covers successful calls. That makes checking failures important before ranking by speed. Without eligible samples the policy selects an allowed default.",
      "enterprise-genai-gateway/blob/23cedc73d474762e8f644d0c4ebea92baa4d4ff5/src/genai_platform/application/routing.py",
    ],
  ];
  projects = [
    {
      title: "Enterprise GenAI Gateway",
      repo: "enterprise-genai-gateway",
      img: "review-flow.png",
      stack: "Python · Strands Agents · MCP",
      pt: "Um supervisor coordena pesquisa, análise e redação. A abertura de chamados exige aprovação humana. Em seis execuções locais, o fluxo respeitou as seis decisões. Uma fonte incorreta mostrou por que ainda é preciso revisar o conteúdo.",
      en: "A supervisor delegates research, analysis and writing. Ticket creation requires human approval. All six local runs respected the decision. A missed source illustrates why findings still require review.",
      ref: "evals/reports/slice-04/README.md",
    },
    {
      title: "genai-docs-assistant",
      repo: "genai-docs-assistant",
      img: "rag.png",
      stack: ".NET 8 · Angular · Ollama",
      pt: "Implementei busca híbrida e reordenação por diversidade em um assistente de documentos com 260 testes automatizados. Com Qwen3, a fonte esperada ficou em primeiro em 53 de 54 perguntas com resposta. A busca recusou as dez perguntas fora do escopo.",
      en: "I implemented hybrid retrieval and diversity reranking in a document assistant with 260 automated tests. With Qwen3, the expected source ranked first on 53 of 54 answerable questions. Retrieval abstained on all ten unrelated questions.",
      ref: "data/extended/RETRIEVAL.md",
    },
    {
      title: "Harmony",
      repo: "Harmony",
      img: "harmony.png",
      stack: "Rust · Tauri · React · WebRTC",
      pt: "Desenvolvi chat, voz e compartilhamento de tela. Na CI Linux com oito clientes e mídia gerada, os sete espectadores exibiram 13,53 a 15,00 FPS em 720p, sem congelamentos. A compilação, instalação e remoção do cliente Windows passaram em uma etapa separada.",
      en: "I built chat, voice and screen sharing. In Linux CI with eight clients and generated media, seven viewers displayed 13.53–15.00 FPS at 720p without freezes. The Windows build, installation and removal passed in a separate job.",
      ref: "docs/CAPACITY-PROFILES.md",
    },
  ];
}
bootstrapApplication(Profile);
