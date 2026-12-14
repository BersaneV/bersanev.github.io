import { Component, signal } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
@Component({ selector: "app-root", templateUrl: "./profile.html" })
class Profile {
  en = signal(location.search === "?lang=en");
  constructor() {
    this.lang(this.en());
  }
  lang(v: boolean) {
    this.en.set(v);
    document.documentElement.lang = v ? "en" : "pt-BR";
    history.replaceState(null, "", (v ? "/?lang=en" : "/") + location.hash);
  }
  tr(pt: string, en: string) {
    return this.en() ? en : pt;
  }
  git = "https://github.com/BersaneV/";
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
      pt: "Avaliei a busca com oito documentos e 36 perguntas. Em 20 das 24 perguntas respondíveis, a fonte esperada apareceu entre os quatro primeiros resultados offline.",
      en: "I evaluated retrieval with eight documents and 36 questions. Offline search placed the expected source in the top four for 20 of 24 answerable questions.",
      ref: "docs/EVALUATION.md",
    },
    {
      title: "Harmony",
      repo: "Harmony",
      img: "harmony.png",
      stack: "Rust · Tauri · React · WebRTC",
      pt: "Em oito VMs Windows, os sete espectadores receberam vídeo em 720p a cerca de 29 FPS. Os testes de 1080p60 e 1440p60 ficaram abaixo da meta.",
      en: "Across eight Windows VMs, seven viewers received 720p video at about 29 FPS. The 1080p60 and 1440p60 trials missed their targets.",
      ref: "docs/EXE-WAN-0.4.2.md",
    },
  ];
}
bootstrapApplication(Profile);
