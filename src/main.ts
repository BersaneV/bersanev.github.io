import {Component,signal} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
@Component({selector:'app-root',templateUrl:'./profile.html'})
class Profile {
 en=signal(location.search==='?lang=en');
 constructor(){this.lang(this.en())}
 lang(v:boolean){this.en.set(v); document.documentElement.lang=v?'en':'pt-BR';history.replaceState(null,'',(v?'/?lang=en':'/')+location.hash)}
 tr(pt:string,en:string){return this.en()?en:pt}
 git='https://github.com/BersaneV/';
 projects=[
 {title:'Enterprise GenAI Gateway',repo:'enterprise-genai-gateway',img:'review-flow.png',stack:'Python · Strands Agents · MCP',pt:'Um supervisor coordena pesquisa, análise e redação. A abertura de chamados exige aprovação humana. Em seis execuções locais, o fluxo respeitou as seis decisões. Uma fonte incorreta mostrou por que ainda é preciso revisar o conteúdo.',en:'A supervisor delegates research, analysis and writing. Ticket creation requires human approval. All six local runs respected the decision. A missed source illustrates why findings still require review.',ref:'evals/reports/slice-04/README.md'},
 {title:'genai-docs-assistant',repo:'genai-docs-assistant',img:'rag.png',stack:'.NET 8 · Angular · Ollama',pt:'Avaliei a busca com oito documentos e 36 perguntas. Em 20 das 24 perguntas respondíveis, a fonte esperada apareceu entre os quatro primeiros resultados offline.',en:'I evaluated retrieval with eight documents and 36 questions. Offline search placed the expected source in the top four for 20 of 24 answerable questions.',ref:'docs/EVALUATION.md'},
 {title:'Harmony',repo:'Harmony',img:'harmony.png',stack:'Rust · Tauri · React · WebRTC',pt:'Em oito VMs Windows, os sete espectadores receberam vídeo em 720p a cerca de 29 FPS. Os testes de 1080p60 e 1440p60 ficaram abaixo da meta.',en:'Across eight Windows VMs, seven viewers received 720p video at about 29 FPS. The 1080p60 and 1440p60 trials missed their targets.',ref:'docs/EXE-WAN-0.4.2.md'}]
}
bootstrapApplication(Profile);
