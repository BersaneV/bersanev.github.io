export const studies = [
  {
    slug: "enterprise-genai-gateway",
    title: ["Quem pode abrir o chamado?", "Who can create the ticket?"],
    problem: [
      "Uma revisão de conformidade precisa de fontes e de uma decisão responsável. Uma conclusão plausível pode citar a política errada.",
      "A compliance review needs evidence and an accountable decision. A plausible finding can cite the wrong policy.",
    ],
    build: [
      "Criei um supervisor em Python com Strands Agents. O pesquisador consulta dois servidores MCP, o analista compara pareceres e o redator propõe uma ação. O supervisor pausa antes da criação do chamado.",
      "I built a Python supervisor with Strands Agents. A researcher queries two MCP servers, an analyst compares verdicts and a writer proposes an action. The supervisor pauses before ticket creation.",
    ],
    steps: [
      [
        "Pesquisa",
        "Research",
        "Busca nos documentos e nos dados de conformidade via MCP.",
        "Search documents and compliance data through MCP.",
      ],
      [
        "Análise",
        "Analysis",
        "Três modelos votam sobre o achado. Uma votação não substitui a leitura da fonte.",
        "Three models vote on the finding. Voting cannot replace checking the source.",
      ],
      [
        "Redação",
        "Drafting",
        "A proposta reúne o achado e a ação sugerida para revisão.",
        "The draft pairs the finding with a proposed action for review.",
      ],
      [
        "Decisão",
        "Decision",
        "O usuário pode aprovar ou recusar. O ensaio conta os chamados antes e depois.",
        "The user approves or declines. The trial counts tickets before and after.",
      ],
    ],
    choice: [
      "Separei a proposta da execução. O modelo pode sugerir uma ação, mas a aplicação só a executa após aprovação. Em seis execuções locais, três aprovações criaram um chamado cada e três recusas mantiveram a contagem.",
      "I separated the proposal from execution. The model can suggest an action, but the application requires approval. In six local trials, three approvals each created one ticket and three denials left the count unchanged.",
    ],
    limits: [
      "Uma transcrição mostrou que o pesquisador citou uma norma de revisão de acesso em vez da política esperada. O próximo teste deve medir se cada conclusão tem suporte no trecho citado.",
      "In one transcript, the researcher cited an access review standard instead of the intended policy. The next test should measure whether each claim is supported by the cited passage.",
    ],
    stats: ["3/3", "3/3", "2"],
    labels: [
      ["aprovações", "approvals"],
      ["recusas", "denials"],
      ["servidores MCP", "MCP servers"],
    ],
  },
  {
    slug: "genai-docs-assistant",
    title: [
      "Qual documento sustenta a resposta?",
      "Which document supports the answer?",
    ],
    problem: [
      "Quando a pergunta usa palavras diferentes das do documento, a busca lexical pode perder a fonte. Ao baixar o corte, também cresce o risco de responder fora do escopo.",
      "Lexical search can miss a source when a question uses different vocabulary. Lowering the cutoff can also bring unrelated material into the answer.",
    ],
    build: [
      "Implementei ingestão, busca e geração com C#/.NET 8, Angular, SQLite e Ollama. Comparei três provedores de embeddings e três estratégias de ordenação. A suíte tem 222 testes .NET e 38 Angular.",
      "I built ingestion, retrieval and generation with C#/.NET 8, Angular, SQLite and Ollama. I compared three embedding providers and three ranking strategies. The suite includes 222 .NET tests and 38 Angular tests.",
    ],
    steps: [
      [
        "Indexar",
        "Index",
        "Trechos de até 800 caracteres com sobreposição de 120.",
        "Chunks of up to 800 characters with 120 characters of overlap.",
      ],
      [
        "Buscar",
        "Retrieve",
        "A busca híbrida combina 75% de similaridade de cosseno e 25% de cobertura lexical.",
        "Hybrid scoring combines 75% cosine similarity with 25% lexical coverage.",
      ],
      [
        "Ordenar",
        "Rank",
        "O corte vem antes da diversificação opcional. A primeira passagem de cada documento ganha prioridade.",
        "The cutoff precedes optional diversification. Each document’s best passage gets priority.",
      ],
      [
        "Responder",
        "Answer",
        "Sem passagens elegíveis, o sistema recusa. Com contexto, verifica-se a referência citada.",
        "Without eligible passages, the system abstains. With context, the cited source can be checked.",
      ],
    ],
    choice: [
      "Calibrei os limites com 36 perguntas e avaliei outras 64. Com Qwen3, a busca híbrida elevou os acertos em primeiro lugar de 51 para 53 em 54. As dez recusas corretas foram preservadas. A diversificação empatou e ficou opcional.",
      "I calibrated thresholds on 36 questions and evaluated another 64. With Qwen3, hybrid retrieval raised first-place hits from 51 to 53 out of 54. All ten correct abstentions held. Diversity reranking tied and remains optional.",
    ],
    limits: [
      "O caso 86 ficou sem contexto, embora a regra de empréstimo constasse na biblioteca. As perguntas já tinham sido usadas em outro experimento. O próximo passo é medir em documentos inéditos com revisão independente.",
      "Case 86 retrieved no context despite the library rule being present. The questions had appeared in a previous experiment. The next step is to evaluate unseen documents with independent review.",
    ],
    stats: ["53/54", "10/10", "20.88 ms"],
    labels: [
      ["fonte em primeiro", "top-ranked source"],
      ["recusas corretas", "correct abstentions"],
      ["p95 da busca local", "local retrieval p95"],
    ],
  },
  {
    slug: "harmony",
    title: [
      "Quantos quadros chegam à tela?",
      "How many frames reach the screen?",
    ],
    problem: [
      "Em chamadas com uma tela compartilhada, a taxa configurada não revela quantos quadros cada participante vê. Um receptor lento pode desaparecer na média.",
      "In screen sharing, the configured rate cannot tell us how many frames each participant sees. An average can hide a slow viewer.",
    ],
    build: [
      "Desenvolvi voz, chat e compartilhamento com Rust, Tauri, React e WebRTC. Instrumentei os ensaios para separar taxa recebida, exibição, continuidade do áudio e consumo de recursos.",
      "I built voice, chat and screen sharing with Rust, Tauri, React and WebRTC. I instrumented trials to distinguish reception, display, audio continuity and resource use.",
    ],
    steps: [
      [
        "Captura",
        "Capture",
        "Os ensaios locais usam mídia gerada ou uma aba de teste controlada.",
        "The local trials use generated media or an owned test tab.",
      ],
      [
        "Transporte",
        "Transport",
        "A malha de oito clientes forma 28 pares e 56 fluxos direcionais de voz.",
        "Eight clients form 28 pairs and 56 directed voice streams.",
      ],
      [
        "Reprodução",
        "Playback",
        "Meço os quadros exibidos por receptor e os intervalos com áudio comprometido.",
        "I measure displayed frames per viewer and intervals with impaired audio.",
      ],
      [
        "Validação",
        "Validation",
        "Comparo as taxas sem arredondar antes de aplicar o limite de 12 FPS na meta de 15.",
        "I compare unrounded rates against a 12 FPS minimum for a 15 FPS target.",
      ],
    ],
    choice: [
      "Uma execução anterior registrou 15,00 FPS totais e apenas 11,97 exibidos em um cliente. Mantive o limite e passei a publicar a margem de cada receptor. A execução seguinte em Linux passou com 13,53 a 15,00 FPS.",
      "One earlier run recorded 15.00 total FPS but only 11.97 displayed on one client. I kept the threshold and reported the margin for each viewer. The subsequent Linux run passed at 13.53 to 15.00 FPS.",
    ],
    limits: [
      "O teste com dispositivos simulados passou. Com WebAudio em oito processos, houve falhas de áudio a 1 e 4 Mb/s. A causa ainda está aberta. É preciso testar em máquinas físicas e redes domésticas.",
      "The generated-device test passed. WebAudio across eight processes had audio failures at 1 and 4 Mb/s. The cause remains open. Physical devices and home networks still need testing.",
    ],
    stats: ["8", "720p", "0"],
    labels: [
      ["clientes Linux", "Linux clients"],
      ["resolução testada", "tested resolution"],
      ["intervalos congelados", "frozen intervals"],
    ],
  },
];
