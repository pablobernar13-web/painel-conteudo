/* =====================================================================
   DADOS DO PAINEL @opablobernar
   Este é o ÚNICO arquivo que os agentes editam para mudar o painel.
   - PERFIL: números do topo
   - REELS: vídeos (texto para gravar, tela, falar no final, legenda)
   - STORIES: por data -> [quando, o que postar, texto a escrever, figurinha]
   - BROLL: por data -> imagens para filmar e usar depois (não postar)
   - EXTRAS: tarefas avulsas com data
   - START/END: período do plano (AAAA-MM-DD)
   Regras: manter JavaScript válido; textos com crase `...`; não usar crase dentro do texto.
   Ids de vídeo (n) nunca mudam depois de publicados: o progresso marcado depende deles.
   ===================================================================== */
const PERFIL={seguidores:59,seguidoresData:"15/12",destaqueNum:2900,destaqueTxt:"views nos últimos 30 dias"};

/* ---------- VÍDEOS: texto completo para o teleprompter ---------- */
const REELS=[
 {n:1,pilar:"ISO",gravar:"2026-11-17",postar:"2026-11-18",onde:"Casa ou carro parado",
  tela:"Seu certificado ISO 9001 tem data pra vencer.",
  texto:`Seu certificado ISO 9001 tem data pra vencer. E muita empresa ainda não olhou isso.

A versão 2026 da norma saiu em setembro. Quem é certificado na versão 2015 tem até 30 de setembro de 2029 pra fazer a transição.

Parece longe, né? Mas a transição costuma entrar numa auditoria de manutenção ou de recertificação. Então ela vai cair numa das suas próximas auditorias, e vale conversar com a certificadora agora.

E se a sua empresa ainda vai se certificar: a partir de março de 2028, só dá pra certificar na versão nova.

O primeiro passo não é reescrever tudo. É fazer uma análise de lacunas: comparar o que você já tem com o que mudou.`,
  final:"Manda esse vídeo pra quem cuida da qualidade aí na sua empresa.",
  legenda:`Certificado ISO 9001:2015 tem prazo: 30/09/2029.
A versão 2026 saiu em 16/09/2026, e a transição acontece numa auditoria de manutenção ou recertificação dentro desse período.
Empresa que ainda vai se certificar: a partir de 31/03/2028, só na versão 2026.
Não precisa reescrever o sistema. Comece com uma análise de lacunas.
Fonte: ISO/TC 176/SC 2. Confirme os prazos com a sua certificadora.`},

 {n:2,pilar:"IA · agentes",gravar:"2026-11-22",postar:"2026-11-23",onde:"Fala: carro parado ou em casa. B-roll: mapa de 7 s",
  tela:"Trabalho de semanas, feito em dias por uma equipe de IA.",
  texto:`Trabalho de semanas, feito em dias por uma equipe de IA.

Eu não uso um chat só. Eu organizo a IA como uma equipe.

Cada agente tem uma função: um pesquisa, outro escreve, outro só revisa.

Quem escreve nunca revisa o próprio trabalho. Sozinha, a IA erra sem perceber. Com um revisor, o erro aparece antes de chegar a mim.

Eu dou a direção, a equipe entrega, e a decisão é minha.`,
  final:"Me segue que nos próximos vídeos eu mostro cada agente por dentro.",
  legenda:`Trabalho de semanas, feito em dias por uma equipe de IA.
O segredo não é a ferramenta: é dar uma função a cada agente e ter alguém revisando.
Quem escreve nunca revisa. A decisão final é sempre da pessoa.
Me segue que nos próximos vídeos eu mostro cada agente por dentro.`,
  nota:"Usar o vídeo de 7 s do mapa de documentos como B-roll durante o 3º e 4º parágrafos. Tela sem nome de cliente nem documento de cliente. Sem números exatos nem nome de empresa. 'Semanas em dias' só de forma abrangente. Detalhes (revisão de auditor, a confirmar, prática implantada) ficam para a série."},

 {n:3,pilar:"Carreira",gravar:"2026-11-17",postar:"2026-11-20",onde:"Casa",
  tela:"Comecei como menor aprendiz. Hoje sou gestor de projetos.",
  texto:`Comecei como menor aprendiz. Hoje sou gestor de projetos.

Em 2014 eu era menor aprendiz numa empresa de máquinas. Fazia compra, cotação, controle de estoque.

Depois virei assistente administrativo. Nota fiscal, boleto, negociação, atendimento.

A virada foi quando eu comecei a estudar dados. Python, Power BI, SQL. Comecei a resolver o problema que ninguém queria resolver: o relatório que levava dias, a planilha que ninguém entendia.

Isso me levou pra analista, depois pra cuidar do sistema de gestão de qualidade e segurança da informação. E hoje eu sou gestor de projetos em projetos de infraestrutura.

No caminho fiz faculdade, pós em Big Data e MBA em gestão de projetos.

Hoje eu uso IA e dados no trabalho todo dia. E é isso que eu vou te mostrar aqui.`,
  final:"Me segue: toda semana eu mostro como uso IA e dados no trabalho.",
  legenda:`2014: menor aprendiz.
Depois: assistente administrativo, analista, sistema de gestão.
Hoje: gestor de projetos de infraestrutura, usando IA e dados todo dia.
Me segue: toda semana eu mostro como, sem enrolação.`,
  nota:"Depois de postar, fixe este vídeo no topo do perfil."},

 {n:4,pilar:"Rotina",gravar:"2026-11-21",postar:"2026-11-21",onde:"Montagem dos clips de quarta a sexta (sem fala)",
  tela:"Gestor de projetos de dia. Academia e corrida de noite.",
  texto:`(Vídeo sem fala, 10 a 15 segundos, com música baixa.)

Sequência de clips de 1 a 2 segundos cada:
café com ovos → carro → tela do computador → marmita → academia → corrida → relógio com os km.

Texto fixo na tela durante o vídeo todo:
Gestor de projetos de dia. Academia e corrida de noite.`,
  final:"(Sem fala. O pedido vai na legenda: “Me segue pra ver a rotina real.”)",
  legenda:`7h café. Dia de projeto. 17h30 academia. Depois, corrida.
Quinta e sábado, natação. Domingo, marmita da semana.
Não é motivação, é agenda.
Me segue pra ver a rotina real.`},

 {n:5,pilar:"IA · automação",gravar:"2026-11-19",postar:"2026-11-19",onde:"HOJE. Voz off (sem aparecer): narração gravada por cima do vídeo de tela de 19/11 (sem áudio). Cortes: mapa 0-14 s + pastas 22-43 s. Vídeo já legendado",
  tela:"Toda a documentação ISO, conectada num mapa.",
  texto:`[0-4 s | imagem: mapa | tela: só o gancho escrito]
Esse é o mapa de toda a documentação ISO de um sistema de gestão. Quem mantém ele é uma equipe de agentes de IA que eu criei.

[4-14 s | imagem: mapa]
Cada ponto é um documento. Cada linha mostra quem cita quem. Se um documento muda, eu vejo na hora o que está ligado a ele.

[14-26 s | imagem: pastas do VS Code]
Por trás, cada agente tem uma função escrita: um gerente distribui o trabalho, especialistas cuidam cada um de uma norma, um levanta a legislação e um redator escreve os documentos.

[26-35 s | imagem: pastas rolando]
E um auditor só revisa, sem editar nada. Quem escreve nunca revisa o próprio trabalho.`,
  final:"Nos próximos vídeos eu mostro cada agente por dentro. Me segue pra não perder.",
  legenda:`Toda a documentação ISO de um sistema de gestão, conectada num mapa.
Por trás, uma equipe de agentes de IA: gerente, especialista por norma, legislação, redator e auditor.
Quem escreve nunca revisa.
Nos próximos vídeos eu mostro cada agente por dentro. Me segue pra não perder.`,
  nota:`PRONTO PARA POSTAR: midia/processado/reels-05-final.mp4 (25,8 s, 720x1280) já com textos de tela, 2 sons de transição, legendas queimadas (também em midia/processado/reels-05.srt) e borrões (logo no mousepad, barra do navegador, nomes das pastas de projeto no VS Code, título "Núcleo do SGI", barra de tarefas). NÃO ativar a legenda automática do Instagram (já vai legendado). Original intacto em midia/entrada/referencias. Vale ver o vídeo inteiro uma vez antes de postar; a legenda ~19 s saiu "Um audita ou revisa." (conferir se bate com o que você falou). Capa: um quadro dos primeiros 2 s com o texto do gancho.`},

 {n:6,pilar:"Gestão de projetos",gravar:"2026-11-20",postar:"2026-11-24",onde:"Casa",
  tela:"5 erros de quem gerencia projeto. O 3º é o que eu mais vejo.",
  texto:`Cinco erros de quem gerencia projeto. Presta atenção no terceiro.

Um: começar sem escopo escrito. Se não está no papel, cada um entende uma coisa.

Dois: reunião sem dono e sem prazo pra cada tarefa. Termina, todo mundo concorda e ninguém faz.

Três: só olhar o prazo final. Projeto não atrasa no último dia. Atrasa um pouquinho toda semana.

Quatro: guardar problema pra contar depois. Risco avisado cedo é risco barato.

Cinco: medir tudo e não decidir nada. Indicador que não muda decisão é enfeite.

O que eu mais vejo é o número três. Lembra qual era?`,
  final:"Me segue que toda semana eu mostro mais sobre gestão de projetos.",
  legenda:`5 erros de gestão de projetos.
O 3º é o que eu mais vejo, e quase ninguém percebe.
Me segue que toda semana eu mostro mais sobre gestão de projetos.`,
  nota:"Se puder, conte um caso seu no erro 3, sem citar cliente."},

 {n:7,pilar:"IA + ISO",gravar:"2026-11-22",postar:"2026-11-25",onde:"Casa + tela",
  tela:"Uma IA revisou meu procedimento de ISO. Olha o parecer (EXEMPLO).",
  texto:`Uma IA revisou meu procedimento de ISO. Olha o parecer.

Eu criei um plugin que trabalha como uma equipe: um agente escreve, outro é especialista na norma, e o auditor revisa sem poder editar nada, no estilo da ISO 19011.

Exemplo inventado só pra este vídeo: o auditor aponta que o procedimento descreve o controle de documentos, mas não diz quem aprova a emissão. Ele não corrige. Só registra o achado e devolve pro redator.

Quando falta informação, a IA escreve a confirmar pela empresa, em vez de inventar.

E documento pronto não é prática implantada: escrever o procedimento é uma coisa, a empresa fazer de verdade é outra.

Ele não substitui gente. A IA acha, o humano decide o que é problema.`,
  final:"Me segue que nos próximos vídeos eu mostro como a equipe funciona por dentro.",
  legenda:`Uma equipe de agentes de IA revisando documento ISO: um escreve, um é especialista na norma, um audita sem editar.
O auditor só dá o parecer e devolve pro redator. Quando falta dado, a IA marca a confirmar.
O exemplo do vídeo é ilustrativo.
A IA encontra, o humano decide.
Me segue pra ver a equipe por dentro nos próximos vídeos.`,
  nota:"Exemplo de parecer é ilustrativo e genérico (dito na fala); sem dado de cliente nem número de pareceres. Tela: mostrar um parecer de exemplo montado só pro vídeo."},

 {n:8,pilar:"Bastidor",gravar:"2026-11-20",postar:"2026-11-26",onde:"Casa",
  tela:"Criei um software depois do expediente. Ele já tem cliente pagando.",
  texto:`Criei um software depois do expediente. E ele já tem cliente pagando.

É um sistema de auditoria de iluminação pública, baseado na norma de iluminação viária, a ABNT NBR 5101 de 2024.

Foram três meses de código, à noite e no fim de semana, e mais seis meses de teste.

O primeiro cliente fechou com mensalidade fixa.

O que eu aprendi: ninguém compra software. Compra o problema resolvido. E eu conhecia esse problema porque já tinha vivido ele de perto.`,
  final:"Me segue que nos próximos vídeos eu conto o resto da história.",
  legenda:`3 meses de código depois do expediente. 6 meses de teste. 1 cliente pagando.
Ninguém compra software, compra o problema resolvido.
Me segue que eu conto o resto nos próximos vídeos.`,
  nota:"Liberado (Pablo confirmou em 17/11). Não fale o nome do cliente nem o valor do contrato."},

 {n:9,pilar:"Reflexão",gravar:"2026-11-25",postar:"2026-11-27",onde:"Logo depois da corrida, ainda na rua",
  tela:"Correr me ensinou mais sobre prazo do que o MBA.",
  texto:`Correr me ensinou mais sobre prazo do que o MBA.

Quem começa a corrida no sprint quebra no meio. Projeto é igual: a equipe que começa no gás total é a que atrasa no fim.

Na corrida eu aprendi a olhar o ritmo, não a linha de chegada. Quanto eu fiz hoje, quanto falta, se dá pra manter.

No projeto a pergunta é a mesma, toda semana: nesse ritmo, a gente chega?

Constância ganha de intensidade. Na rua e no cronograma.`,
  final:"Manda pra alguém que começou o projeto no sprint.",
  legenda:`Ritmo > pressa.
Na corrida e no cronograma.
Manda pra quem começou o projeto no sprint.`},

 {n:10,pilar:"Rotina + gestão",gravar:"2026-11-22",postar:"2026-11-29",onde:"Cozinha, fazendo as marmitas",
  tela:"Planejo marmita igual planejo projeto.",
  texto:`Eu planejo marmita igual planejo projeto.

Escopo: o que entra no cardápio da semana. Proteína, carboidrato, salada. Sem inventar no meio do caminho.

Prazo: domingo. Se não fizer no domingo, a semana desanda.

Recurso: uma ida ao mercado, com lista. Sem lista, o orçamento estoura.

Entrega: cinco almoços prontos na geladeira.

E no domingo seguinte eu reviso o que não funcionou. Isso tem nome: lição aprendida.`,
  final:"Salva pra montar a sua no próximo domingo.",
  legenda:`Escopo, prazo, recurso, entrega e lição aprendida.
Gestão de projetos também serve pra marmita.
Salva pra montar a sua no próximo domingo.`},

 {n:11,pilar:"Carreira · bastidor SGI",gravar:"2026-12-15",postar:"2026-12-16",onde:"Casa, terça à noite, rosto. Imagens de apoio: foto do crachá ou da mesa sem dado, print de pasta genérica, clip de 5 s digitando",
  tela:"Você sabe pra que serve um SGI?",
  texto:`Você sabe pra que serve um SGI?

SGI é sistema de gestão integrado. Um só sistema para cuidar de qualidade, segurança da informação, meio ambiente e outras normas ao mesmo tempo.

Na prática, ele faz quatro coisas.

Padroniza o processo: todo mundo faz do mesmo jeito.
Mapeia o risco: o problema é previsto antes de acontecer.
Melhora sempre: erro vira ação, e ação vira regra nova.
E junta tudo numa auditoria só, em vez de uma para cada norma.

Exemplo imaginário. Um cliente reclama de um atraso. Sem SGI, alguém apaga o incêndio e o erro volta no mês seguinte. Com SGI, a causa é registrada, alguém vira responsável e o processo muda.

Certificado na parede não é isso. É a empresa aprender com o próprio erro.

Eu convivia com isso nos projetos e agora faço parte do time que cuida do SGI.`,
  final:"Me segue que nos próximos vídeos eu explico cada parte de um SGI.",
  legenda:`Você sabe pra que serve um SGI?
Sistema de gestão integrado é um só sistema para várias normas: processo padronizado, risco mapeado e melhoria contínua.
O ganho é uma auditoria só, e o erro que vira regra em vez de voltar no mês seguinte.
Certificado na parede não é o objetivo.
Me segue que eu explico cada parte nos próximos vídeos.`,
  nota:"Conteúdo genérico, sem dado interno nem cliente. Fala de SGI de forma geral; a última frase sobre ele fazer parte do time é a única menção pessoal. Conferir se ele quer manter 'aqui' ou dizer só 'passei a fazer parte do time'."},

 {n:12,pilar:"Iluminação pública + PPP",gravar:"2026-12-17",postar:"2026-12-18",onde:"Carro parado, rosto. Imagens de apoio: slide com a referência ao art. 149-A da Constituição (só depois de conferir o texto), b-roll genérico de poste e câmera urbana (banco ou foto própria, sem placa de cidade)",
  tela:"Uma emenda constitucional já permite pagar câmera com a contribuição de iluminação.",
  texto:`Uma emenda constitucional já permite pagar câmera com a contribuição de iluminação. Mas como isso entra numa PPP que já existe?

A Emenda 132 de 2023 mexeu no artigo 149-A da Constituição. A contribuição de iluminação pública pode custear também sistemas de monitoramento para segurança e preservação de logradouros. [conferir o texto literal antes de gravar]

Quem trabalha com PPP de iluminação está discutindo dois caminhos.

Um: reequilíbrio. É um aditivo de escopo, que mexe na contraprestação, nos indicadores e nos anexos.

Dois: atividades relacionadas, as receitas acessórias. Funciona quando o contrato prevê o poder concedente como único usuário.

Nenhum dos dois é automático. O que passa depende de como o contrato foi escrito.`,
  final:"Me segue que nos próximos vídeos eu mostro o que costuma travar esse aditivo.",
  legenda:`Uma emenda constitucional já permite pagar câmera com a contribuição de iluminação.
O desafio é como isso entra numa PPP que já está rodando.
O setor discute dois caminhos: reequilíbrio ou atividades relacionadas.
Nenhum é automático: depende de como o contrato foi escrito.
Me segue que eu continuo essa série.`,
  nota:`CONFERIR ANTES DE GRAVAR: texto literal da EC 132/2023 (art. 149-A da CF) em planalto.gov.br/ccivil_03/Constituicao/Emendas/Emc/emc132.htm. Hoje só temos fonte secundária; se o texto divergir, ajustar a frase ou cortar. Sigilo: não citar município, concessionária, pessoa, tribunal, cláusula numerada nem valor; falar como tendência do setor. Passar pelo social-media antes de postar.`},

 {n:13,pilar:"Reflexão",gravar:"2026-12-18",postar:"2026-12-19",onde:"Logo depois da corrida, ainda na rua, rosto. Imagens de apoio: clip do relógio com os km, clip de natação (sábado)",
  tela:"Correr me ensinou mais sobre prazo do que o MBA.",
  texto:`Correr me ensinou mais sobre prazo do que o MBA.

Projeto atrasa do mesmo jeito que corredor quebra: saiu forte demais e o gás acabou antes do fim.

Dá para evitar com uma conta simples. Pegue o prazo total e divida em marcos. Projeto de 12 semanas, por exemplo. Um marco a cada duas.

Em cada marco, compare duas porcentagens: quanto do tempo já passou e quanto do trabalho já está pronto. Passou 50% do tempo e só 30% está pronto? Você está atrasado, e ainda dá para ajustar escopo ou equipe.

Descobrir isso na semana 11 é tarde. Na semana 4 é barato.

Eu faço isso nos projetos e na rua: defino o ritmo antes de largar e confiro no caminho.

Prazo é ritmo repetido, não esforço heroico.`,
  final:"Me segue que eu mostro como eu monto esses marcos em um projeto de verdade.",
  legenda:`Correr me ensinou mais sobre prazo do que o MBA.
Como conferir o ritmo de um projeto: divida o prazo em marcos e compare % do tempo com % do trabalho pronto.
Atraso descoberto cedo é barato. Descoberto no fim, não tem ajuste.
Me segue que eu mostro como eu monto isso.`,
  nota:"Se quiser, cite o seu km ou tempo real da corrida de hoje como prova, em uma frase: [km/tempo]. O exemplo 12 semanas e 50%/30% é ilustrativo, não é número de projeto real."},

 {n:14,pilar:"IA no trabalho",gravar:"2026-12-20",postar:"2026-12-22",onde:"Casa, rosto (gravar no lote de domingo). Imagem de apoio: tela de um agente rodando, SEM dado de cliente (demo curta, a única de IA da semana)",
  tela:"O que a IA faz no meu trabalho de gestão e o que ela nunca vai fazer.",
  texto:`O que a IA faz no meu trabalho de gestão e o que ela nunca vai fazer.

O que ela faz: organiza documento, compara versão de norma, rascunha texto, aponta o que está faltando. Trabalho de semanas vira trabalho de dias.

O que ela nunca vai fazer: decidir por mim. Assinar. Responder por um resultado. Entender o contexto da empresa que não está escrito em lugar nenhum.

Por isso eu sigo duas regras. Quem escreve não revisa o próprio trabalho. E quando falta informação, a IA marca a confirmar em vez de inventar.

A IA acha. Eu decido.`,
  final:"Me segue que eu mostro, passo a passo, como eu organizo essa equipe de agentes.",
  legenda:`O que a IA faz no meu trabalho de gestão: organiza, compara, rascunha, aponta o que falta.
O que ela nunca faz: decidir, assinar, responder pelo resultado.
Quem escreve não revisa. Falta dado? A IA marca a confirmar.
Me segue que eu mostro como eu organizo isso.`,
  nota:"Tela do agente sem nome de cliente, de documento ou de PPP. Sem número interno. Só 1 demo de IA na semana."},

 {n:15,pilar:"PPP de IP · videomonitoramento 2/3",gravar:"2026-12-20",postar:"2026-12-23",onde:"Casa, rosto (lote de domingo). Imagens de apoio: animação de lista de escopos só com texto, foto de documento borrado (sem texto legível)",
  tela:"Aditivo com escopo demais: o controle pode derrubar parte.",
  texto:`Aditivo com escopo demais: o controle pode derrubar parte.

Quem trabalha com PPP de iluminação está discutindo como pôr videomonitoramento num contrato que já está rodando. E tem uma lição que se repete.

Quando o aditivo traz muita coisa nova de uma vez, o controle tende a travar. Inovação só é bem-vinda quando o arroz e feijão está bem feito: iluminação funcionando, indicador batendo, medição em dia.

No reequilíbrio, o risco é o objeto novo, que não existia na licitação. Nas atividades relacionadas, o risco é a redação: contrato vago tende a ser barrado.

No fim, quem fiscaliza compara: câmera pelo contrato comum ou pela PPP. Essa conta decide. [valores de comparação, se for citar]

Então vá por partes.`,
  final:"Me segue que nos próximos vídeos eu mostro por que a PPP de iluminação virou plataforma de cidade.",
  legenda:`Aditivo com escopo demais: o controle pode derrubar parte.
Inovação só entra bem quando o básico está bem feito.
Reequilíbrio e atividades relacionadas têm riscos diferentes.
Vá por partes. Me segue que eu continuo essa série.`,
  nota:`CONFERIR: o caso dos mais de dez escopos vem de conversa de trabalho; no vídeo está como tendência ("costuma"). Se tiver fonte pública, citar na legenda; se não, manter só assim. Valores de comparação de custo ficam em [colchete]: não falar número real. Sigilo: sem município, concessionária, pessoa, tribunal, cláusula numerada ou papel seu. Passar pelo social-media antes de postar.`},

 {n:16,pilar:"Rotina + gestão",gravar:"2026-12-20",postar:"2026-12-26",onde:"Filmar o preparo das marmitas no domingo 20 (sem fala) e gravar a voz no carro parado em 23/12. Imagens: clips de preparo e da lista de compras (escopo, prazo, entrega)",
  tela:"Todo domingo eu entrego um projeto de cinco almoços.",
  texto:`Todo domingo eu entrego um projeto de cinco almoços.

E ele mostra os três pontos que definem qualquer projeto.

Escopo: o que entra e o que fica de fora. Na marmita é a lista de compras. O que não está na lista não entra no carrinho. Em projeto, escopo sem limite é o começo do atraso.

Prazo: quando acaba. Na marmita é o domingo, em cerca de [X] horas, tudo cozido e na geladeira.

Entrega: onde descobre se deu certo. Na marmita é quarta-feira, quando eu abro o pote. Se faltou tempero, anoto e ajusto no domingo seguinte. Em projeto, isso se chama lição aprendida, e só vale se mudar o próximo ciclo.

Teste com qualquer tarefa sua: o que entra, até quando, como eu sei que deu certo.`,
  final:"Me segue que eu mostro como eu uso essas três perguntas em projeto de verdade.",
  legenda:`Todo domingo eu entrego um projeto de cinco almoços.
Qualquer projeto se define em três perguntas: o que entra (escopo), até quando (prazo) e como eu sei que deu certo (entrega).
Na marmita: lista de compras, domingo, pote aberto na quarta.
Me segue que eu mostro isso em projeto de verdade.`,
  nota:"Preencher [X] com o tempo real que a marmita leva. Gancho diferente do #10 (que já usa Planejo marmita igual planejo projeto) para não repetir. Pode usar o #10 como referência de estilo."},

 {n:17,pilar:"ISO · data fixa",gravar:"2026-12-26",postar:"2026-12-28",onde:"Casa, rosto (sábado 26, pronto antes do dia 28 (dia da reunião do SGI, sem tempo pra gravar)). Imagens de apoio: slides do checklist de transição (uma etapa por slide), print da página da norma sem trecho extenso, calendário com o prazo [30/09/2029, confirmar com o certificador]",
  tela:"ISO 9001:2026: o checklist para chegar pronto na auditoria.",
  texto:`ISO 9001:2026: o checklist para chegar pronto na auditoria.

A norma já mudou e eu já falei disso aqui. Hoje é o checklist.

Primeiro: pergunte ao certificador em qual auditoria a transição entra e qual o prazo final. Eu não chuto data, eu confirmo.

Segundo: análise de lacunas. Ponha a versão 2015 do seu sistema do lado da 2026 e marque o que falta.

Terceiro: atualize só o que a lacuna mostrou. Política, objetivos, riscos, procedimentos. Não reescreva o que já funciona.

Quarto: a liderança tem que saber explicar o sistema, porque o auditor pergunta pra ela.

Quinto: faça a auditoria interna e a análise crítica já na versão nova, antes da externa, e guarde as evidências.

Se a sua auditoria é em maio, janeiro é o mês de começar.`,
  final:"Me segue que eu mostro cada etapa desse checklist nos próximos vídeos.",
  legenda:`ISO 9001:2026: o checklist prático até a auditoria.
1. Confirmar com o certificador o prazo da transição.
2. Análise de lacunas, 2015 x 2026.
3. Atualizar só o que a lacuna mostrou.
4. Preparar a liderança para a auditoria.
5. Auditoria interna e análise crítica na versão nova, com evidências.
Me segue que eu detalho cada etapa.`,
  nota:`CONFERIR ANTES DE GRAVAR: prazo de transição (30/09/2029, publicada em 16/09/2026) e data limite de certificação na versão nova com o certificador (ex.: DQS ou LRQA). Se algo divergir, ajustar a fala e a legenda; o que não estiver confirmado fica em [colchete]. Fonte: ISO/TC 176/SC 2. O checklist em carrossel (I1) pode virar post separado em janeiro.`},

 {n:18,pilar:"PPP de IP · cidades inteligentes 3/3",gravar:"2026-12-20",postar:"2026-12-27",onde:"Casa, rosto (lote de domingo 20). Imagens de apoio: b-roll genérico de rua à noite e postes (banco ou foto própria, sem placa de cidade), slide com linha do tempo: poste, LED, telegestão, câmera e sensores",
  tela:"Seu poste de rua virou plataforma de câmera e sensor.",
  texto:`Seu poste de rua virou plataforma de câmera e sensor.

Quem trabalha com PPP de iluminação está vendo essa mudança. Primeiro o contrato era trocar lâmpada. Depois veio o LED. Depois a telegestão, que mostra cada ponto em tempo real. Agora, câmera e sensor.

Por que o poste? Ele já está em toda rua, já tem energia e já tem alguém pago pra cuidar dele.

Isso muda o que o contrato precisa prever: bens que voltam ao poder público no fim, desempenho medido, e um anexo próprio para o que é novo.

Mas a plataforma só funciona se a base funcionar. Poste aceso e indicador em dia vêm antes de qualquer câmera.

A cidade inteligente começa no básico funcionando.`,
  final:"Me segue que em 2027 eu continuo mostrando o que muda nas PPPs de iluminação.",
  legenda:`Do poste à cidade inteligente.
Lâmpada, LED, telegestão, câmera e sensor: a PPP de iluminação virou plataforma.
Mas a base precisa funcionar primeiro: poste aceso, indicador em dia.
Me segue que eu continuo essa série.`,
  nota:`Sigilo: tendência do setor; sem município, concessionária, pessoa, tribunal, cláusula numerada, valor real ou papel seu. Se for citar a emenda (art. 149-A da CF, EC 132/2023), só depois de conferir o texto. Passar pelo social-media antes de postar.`},

 {n:19,pilar:"Post imagem: gestão e ISO",gravar:"2026-12-17",postar:"2026-12-17",onde:"FOTO: você sentado à mesa de trabalho, de lado ou de costas, notebook aberto com a tela apagada ou fora de foco, caderno ao lado. Sem terceiros, sem nada legível. Formato vertical 4:5",
  tela:"Documento pronto não é prática implantada.",
  texto:`Montagem (1 imagem): foto ocupando a tela toda, com leve escurecida. Texto branco, fonte sem serifa, alinhado à esquerda, no terço inferior.

Linha 1 (grande): Documento pronto não é prática implantada.
Linha 2 (pequena): Para checar: quem faz, quando faz e onde está o registro.`,
  final:"Me segue que eu mostro como eu faço essa checagem na prática.",
  legenda:`Documento pronto não é prática implantada.
Procedimento escrito prova que alguém planejou. Só o registro é evidência de que alguém fez.
Para checar qualquer processo, três perguntas: quem faz, quando faz e onde está o registro de que foi feito.
Se uma resposta falta, o documento ainda não virou prática.
Me segue que eu mostro como eu faço essa checagem.`,
  nota:`Post de imagem, sem gravar vídeo. Conteúdo é método geral, sem dado de cliente.`},

 {n:20,pilar:"Post imagem: notícia comentada (IA)",gravar:"2026-12-20",postar:"2026-12-20",onde:"FOTO: mesa com notebook fechado e caderno, luz natural, sem tela legível. Alternativa: foto sua de costas olhando a janela",
  tela:"58% dizem: revisar o agente dá mais trabalho que fazer.",
  texto:`Carrossel de 2 telas, fundo escuro liso, texto branco, fonte sem serifa.

Tela 1: 58% dizem: revisar o agente dá mais trabalho que fazer.
Tela 2: Eu concordo em parte: quando ninguém definiu o que ele entrega, revisar pesa. Fonte: EY, via Baguete, 10/12/2026.`,
  final:"Me segue que eu mostro como eu defino o que o agente entrega antes de revisar.",
  legenda:`Seis em cada dez trabalhadores (58%) dizem que revisar o trabalho de agentes de IA dá mais esforço que fazer a tarefa, segundo a EY (via Baguete, 10/12/2026).
Eu concordo em parte: sem dizer o que o agente entrega, revisar dá mais trabalho que fazer.
Por isso eu defino a entrega antes e deixo quem escreve separado de quem revisa.
Me segue que eu mostro como eu faço.
Fonte: baguete.com.br/noticias/ey-58-dos-trabalhadores-dizem-que-agentes-de-ia-nao-ajudam`,
  nota:`Conferir o link e se o número 58% e a frase sobre revisão estão na matéria antes de postar. Opinião é sua, não promete nada que a fonte não traga. Sem dado de cliente.`},

 {n:21,pilar:"Post imagem: PPP de iluminação",gravar:"2026-12-21",postar:"2026-12-21",onde:"FOTO: poste de rua aceso ao entardecer, de baixo para cima, sem placa de cidade, sem pessoas nem carros identificáveis. Alternativa: banco de imagem de poste genérico",
  tela:"Poste aceso vem antes de qualquer câmera.",
  texto:`Carrossel de 2 telas, mesma foto com escurecida, texto branco, fonte sem serifa.

Tela 1: Poste aceso vem antes de qualquer câmera.
Tela 2: Câmera e sensor dependem da energia e do cadastro do ponto de luz. Se o ponto apaga, o que está pendurado nele geralmente apaga junto.`,
  final:"Me segue que eu continuo mostrando o que muda nas PPPs de iluminação.",
  legenda:`Poste aceso vem antes de qualquer câmera.
Câmera e sensor aproveitam o que o poste já tem: energia, ponto cadastrado e desempenho medido.
Se a base falha, o que está pendurado nela também falha.
Me segue que eu continuo mostrando o que muda nas PPPs de iluminação.`,
  nota:`Tendência do setor, sem município, concessionária, pessoa, tribunal, cláusula, valor ou papel seu. Sem citar a emenda constitucional neste post. Combina com o Reel n:18 de 27/12.`},

 {n:22,pilar:"Post imagem: Natal (leve)",gravar:"2026-12-24",postar:"2026-12-24",onde:"FOTO: algo simples do seu dia, por exemplo café na mesa, caneca com luz da janela ou foto sua de costas. Sem tela de trabalho, sem terceiros",
  tela:"Balanço do ano em 3 perguntas de gestão.",
  texto:`Montagem (1 imagem): foto com leve escurecida, texto branco, fonte sem serifa, alinhado à esquerda.

Linha 1 (grande): Balanço do ano em 3 perguntas.
Linha 2 (pequena): 1. O que eu entreguei? 2. O que travou, e por quê? 3. O que eu paro, mantenho ou começo em 2027?`,
  final:"Me segue que em 2027 eu mostro mais de IA, ISO e PPP na prática.",
  legenda:`Balanço do ano em 3 perguntas de gestão.
1. O que eu entreguei? Liste fatos, não sensações.
2. O que travou e por quê? A causa, não o culpado.
3. O que eu paro, mantenho ou começo em 2027? Uma coisa de cada.
Leva 15 minutos. Feliz Natal.
Me segue que em 2027 eu mostro mais de IA, ISO e PPP na prática.`,
  nota:`Dia leve de Natal. Conteúdo útil e curto: postar o que der, sem pressão.`},

 {n:23,pilar:"Post imagem: voluntariado Projeto Pescar",gravar:"2026-12-15",postar:"2026-12-15",onde:"FOTO: você dando aula no Projeto Pescar (a do encontro Missão Possível). Enquadramento: você em primeiro plano, de frente ou de lado, com quadro ou slide ao fundo. Alunos menores só de costas ou fora de foco; se der para identificar o rosto de algum, cortar ou desfocar antes de postar. Sem nome de escola visível. Vertical 4:5",
  tela:"Como transformar um sonho em plano: o método que usei com jovens.",
  texto:`Tela 1 (a foto): foto ocupando a tela toda, leve escurecida. Texto branco, sem serifa, terço inferior.
Linha 1 (grande): Como transformar um sonho em plano: o método que usei com jovens.
Linha 2 (pequena): 3 perguntas: What, So what, Now what.

Tela 2 (fundo liso escuro, texto branco):
Sonho vira plano com 3 perguntas.
1. What? O que eu quero, em uma frase concreta.
2. So what? Consigo? O que já tenho, o que falta e o que leva mais tempo.
3. Now what? O que eu faço hoje, em até 30 minutos.

Tela 3 (fundo liso escuro, texto branco):
Exemplo ilustrativo (não é caso real): Quero trabalhar com dados.
What: ser analista de dados.
So what: já sei o básico de planilha; falta SQL e um projeto para mostrar. Planilha dá para melhorar agora; SQL leva meses.
Now what: hoje, abrir uma planilha com dados públicos e montar um painel simples.
Fui voluntário no Projeto Pescar. Dado da Fundação: o Viva HUB Pescar 2026 teve 244 participações; os professores estimam alcance de 2.240 jovens.`,
  final:"Me segue que eu mostro como a gestão de projetos aparece fora do escritório também.",
  legenda:`Como transformar um sonho em plano.
Três perguntas: What (o que eu quero, em uma frase), So what (consigo? o que tenho, o que falta, o que leva tempo) e Now what (o que eu faço hoje, em até 30 minutos).
Sonho sem a terceira pergunta continua sendo sonho. O primeiro passo precisa caber no dia de hoje.
Usei esse método como voluntário no Projeto Pescar, no encontro Missão Possível. O Viva HUB Pescar 2026 somou 244 participações (199 jovens e 45 professores), com alcance estimado de 2.240 jovens. Obrigado, [@ a confirmar], pela parceria.
Me segue que eu mostro como a gestão de projetos aparece fora do escritório também.`,
  nota:`PENDENTE: (1) trocar [@ a confirmar] pelo @ oficial da Fundação (abrir projetopescar.org.br, ícone do Instagram no rodapé) e marcar também na foto; (2) colocar a foto dele dando aula; (3) desfocar ou cortar menores identificáveis; (4) não citar nome da escola. Números são do relatório público da Fundação (Viva HUB 2026, satisfação 93% com 43 respostas, se quiser usar). Não usar fotos do PDF com rostos de jovens. Carrossel: 3 telas. O exemplo de dados na tela 3 é ilustrativo, não é caso real de aluno.`}
];

/* ---------- STORIES: o que postar em cada dia ---------- */
const STORIES={
 "2026-12-15":[["Tarde","Foto dele dando aula no Projeto Pescar (menores de costas ou desfocados, sem nome de escola)","Sonho sem plano não sai do lugar. 3 perguntas: What (o que eu quero), So what (consigo?) e Now what (o que faço hoje). O método completo está no feed.",""],["Tarde","Print do slide de resultados do Viva HUB Pescar 2026 (244 participações, 2.240 jovens), sem rostos","Viva HUB Pescar 2026: 244 participações. Os professores estimam alcance de 2.240 jovens. Fonte: Fundação Projeto Pescar.","Enquete: “Você já foi voluntário?” Já fui / Quero ser"],["Noite","Card de texto ou foto simples","Obrigado à Fundação Projeto Pescar [@ a confirmar] pela parceria neste ano.","Marcar o @ da Fundação"]],
 "2026-12-16":[["Manhã","Foto do café","Bom dia. Hoje tem vídeo: pra que serve um SGI?",""],["12h20","Compartilhar o vídeo de hoje (n:11)","Pra que serve um SGI? Vídeo novo no feed. Sua empresa tem SGI?","Enquete: Sua empresa tem SGI? Sim / Não / Não sei"],["Noite","Clip de 5 s da academia","Treino feito.",""]],
 "2026-12-17":[["Manhã","Foto do café","Pergunta de quinta: quem paga a câmera de monitoramento da rua? Amanhã eu explico um caminho ligado à iluminação pública.",""],["Tarde","Selfie no carro parado (sem gravar nada de trabalho na tela)","Você sabia que a contribuição de iluminação pode custear câmera de monitoramento? Amanhã eu explico como isso entra num contrato.","Enquete: Sabia / Não sabia"],["Noite","Clip de 5 s da natação","Quinta, natação. Treino na agenda acontece; treino de quando der, quase nunca.",""],["Tarde","Print da manchete da DQS Brasil (fonte visível), sem cortar o link","Notícia: certificados ISO 9001:2015 devem valer até 30/09/2029 (previsão, sujeita à confirmação). Fonte: DQS Brasil. Minha leitura: prazo longo não é desculpa pra deixar pra depois.","Enquete: “Sua empresa já fez gap analysis?” Sim / Ainda não"]],
 "2026-12-18":[["Manhã","Foto do café","Hoje: como a contribuição de iluminação pode entrar num contrato de PPP que já existe. Vídeo ao meio-dia.",""],["12h20","Compartilhar o vídeo de hoje (n:12)","Contribuição de iluminação pagando câmera: dois caminhos para isso entrar numa PPP que já existe. Vídeo novo no feed.","Enquete: “Você já viu videomonitoramento em contrato de iluminação?” Sim / Não"],["Noite","Print do relógio da corrida, com km e tempo","Treino feito. Amanhã: por que quem sai forte demais atrasa, na corrida e no projeto.",""]],
 "2026-12-19":[["Meio-dia","Clip de 5 s da natação","Sábado na piscina: ritmo constante rende mais que arrancada.",""],["12h20","Compartilhar o vídeo de hoje (n:13)","Prazo é ritmo, não arrancada. Vídeo novo: como conferir o ritmo de um projeto dividindo o prazo em marcos.","Slider: “Quantos km você corre por semana?”"],["Fim da tarde","Selfie ou foto do sábado","O que você faz pra desligar no fim de semana?","Caixinha de perguntas"],["Noite","Card de texto com a fonte (ABCIP, Panorama 2025)","Notícia: contratos de concessão de iluminação pública foram de 17 em 2019 para 146 em 2025, segundo a ABCIP (Panorama 2025). Fonte: Jovem Pan. Minha leitura: o setor cresceu rápido, e quem entende o contrato vai ter trabalho.","Enquete: “Sua cidade já tem PPP de iluminação?” Sim / Não sei"]],
 "2026-12-20":[["Manhã","Clip de 5 s do cardio","Domingo é dia de definir a semana: marmita, treino e agenda decididos antes de segunda.",""],["Tarde","Foto das marmitas prontas e clips do preparo (também servem de b-roll do n:16)","Cinco almoços prontos: escopo (lista de compras), prazo (domingo), entrega (a partir de quarta).","Enquete: “Você faz marmita?” Sim / Não"],["Noite","Foto do celular montado pra gravar","Dica de quem grava em lote: um bloco só de gravação poupa a semana inteira de montar cenário e se preparar.",""],["Tarde","Print da manchete (Crypto Briefing, 08/12), fonte visível","Notícia: guia da Anthropic diz que aprovação e revisão de segurança travam agente de IA mais que o protótipo. Fonte: Crypto Briefing. Minha leitura: em gestão é igual, o controle vem antes do piloto.","Enquete: “O que trava mais IA na sua empresa?” Aprovação / Falta de tempo"]],
 "2026-12-21":[["Manhã","Foto do café","Segunda. Qual é a primeira tarefa da sua semana?","Caixinha de perguntas"],["Tarde","Clip da academia","Dica de segunda: comece a semana com uma tarefa pequena já feita. Isso ajuda a manter o ritmo.",""],["Noite","Print da tela de um agente sem dado (prepara o vídeo de amanhã)","Amanhã eu mostro o que a IA faz no meu trabalho e o que ela nunca vai fazer.","Enquete: “Você usa IA no trabalho?” Uso / Ainda não"],["Meio-dia","Print da manchete (CNN Brasil, 15/12), fonte visível","Notícia: a PPP de esgoto de R$ 6,3 bi no Ceará foi a leilão de novo, com dois grupos apresentando propostas. Fonte: CNN Brasil. Minha leitura: o resultado depende também de como o edital reparte o risco.","Enquete: “Quem deve ficar com o risco?” Público / Privado"]],
 "2026-12-22":[["Manhã","Foto da mesa, sem tela legível","Hoje: o que dá para delegar à IA na gestão e o que continua sendo decisão sua.",""],["12h20","Compartilhar o vídeo de hoje (n:14)","O que a IA faz no meu trabalho e o que ela nunca vai fazer.","Enquete: “A IA deve decidir sozinha?” Não / Depende"],["Noite","Clip da academia","Treino feito. Constância vale mais que intensidade.",""],["Tarde","Print da manchete (Microsoft Message Center, 03/12), fonte visível","Notícia: o Planner Agent do Copilot passa a atribuir tarefas e resumir pendências. Fonte: Microsoft Message Center. Minha leitura: útil, mas quem cobra alguém confere antes o que a IA sugeriu.","Enquete: “Você deixaria a IA atribuir tarefas?” Sim / Não"]],
 "2026-12-23":[["Manhã","Foto do café","Hoje: por que aditivo com escopo demais costuma travar no controle.",""],["12h20","Compartilhar o vídeo de hoje (n:15)","Aditivo com muita coisa nova de uma vez: arroz e feijão primeiro.","Caixinha: “Qual dúvida você tem sobre PPP de iluminação?”"],["Noite","Clip de 5 s da natação ou da corrida (opcional)","Fim de ano: separe 15 minutos para listar o que você entregou em 2026. Amanhã deixo 3 perguntas para isso.",""],["Tarde","Card de texto (não usar print da manchete: traz o nome da cidade)","Notícia: em 27/11 um consórcio venceu o leilão de uma concessão de iluminação pública na B3. Fonte: B3. Minha leitura: depois do leilão começa a parte difícil, que é entregar o contrato.","Enquete: “Você acompanha leilão de PPP?” Sim / Não"]],
 "2026-12-24":[["Tarde","Foto pessoal, sem tela de trabalho","Feliz Natal. No feed: balanço do ano em 3 perguntas. O que entreguei, o que travou e o que mudo em 2027.","Enquete: “Você faz balanço de fim de ano?” Faço / Nunca fiz"]],
 "2026-12-26":[["Meio-dia","Clip de 5 s da natação","Sábado na piscina. Pós-Natal, volte à rotina pelo mínimo: 20 minutos de treino contam.",""],["12h20","Compartilhar o vídeo de hoje (n:16)","Escopo, prazo e entrega: as 3 perguntas de qualquer projeto, aplicadas a uma marmita. Vídeo novo.","Enquete: “Você planeja a semana no domingo?” Sim / Não"],["Fim da tarde","Selfie ou foto do dia","Pós-Natal: o que você faz pra voltar à rotina?","Caixinha de perguntas"],["Tarde","Print da manchete (TechCrunch, 02/12), fonte visível","Notícia: a OpenAI liberou o agente Dots no ChatGPT Plus. Fonte: TechCrunch. Minha leitura: com agente, o que importa é conseguir ver o que ele fez.","Enquete: “Você já usou agente de IA?” Já / Ainda não"]],
 "2026-12-27":[["Manhã","Clip de 5 s do cardio","Domingo: cardio e marmita. Amanhã sai o checklist de transição da ISO 9001:2026.",""],["12h20","Compartilhar o vídeo de hoje (n:18)","Poste, LED, telegestão, câmera e sensor: como a PPP de iluminação virou plataforma, em um vídeo.","Caixinha: “O que você quer ver em 2027?”"],["Tarde","Foto das marmitas e clips do preparo","Marmita pronta. Lista de compras fechada antes de ir ao mercado: o que não está na lista não entra.",""],["Noite","Foto do dia","Balanço de 2026 em 3 perguntas: o que entreguei, o que travou e o que mudo. Responda para você, no papel.",""]],
 "2026-12-28":[["Manhã","Foto do café","Hoje: ISO 9001:2026. A pergunta que vem antes de qualquer ajuste no sistema: qual é o prazo combinado com o certificador?",""],["12h20","Compartilhar o vídeo de hoje (n:17)","ISO 9001:2026: o checklist prático até a auditoria.","Enquete: “Sua empresa já combinou a transição com o certificador?” Sim / Não"],["Fim do dia","Foto da mesa ou do caderno, sem dado legível","Checklist no ar. O primeiro passo é falar com o certificador.","Caixinha: “Qual dúvida você tem sobre a transição da ISO 9001?”"]],
};

/* ---------- O que filmar para usar depois (não postar) ---------- */
const BROLL={
 "2026-12-16":["Foto do crachá ou da mesa, sem dado nem tela legível (apoio do n:11)","Print de uma pasta genérica de documentos, sem nome de cliente (apoio do n:11)","Clip de 5 s digitando no teclado (apoio do n:11)"],
 "2026-12-17":["B-roll de poste e câmera urbana, 10 s, sem placa de cidade (apoio do n:12 e do n:18)"],
 "2026-12-18":["Clip do relógio com os km logo após a corrida (apoio do n:13)"],
 "2026-12-19":["Clip de 5 s da natação (apoio do n:13)"],
 "2026-12-20":["Preparo das marmitas: lista de compras, corte, cozimento, porcionamento, geladeira, 2 s cada (n:16)","Tela de um agente rodando, sem dado de cliente, 10 s (apoio do n:14)"],
 "2026-12-23":["Rua à noite com postes acesos, 10 s (apoio do n:18)"],
 "2026-12-26":["Print da página da norma ISO, sem trecho extenso (apoio do n:17)"],
 "2026-12-27":["Clips da marmita e do balanço do ano (stories)"]
};
const EXTRAS=[
 {d:"2026-12-15",id:"t-d12-img-n23",txt:"Post n:23 (Projeto Pescar): colocar a foto dele dando aula, conferir o @ da Fundação em projetopescar.org.br, desfocar ou cortar menores identificáveis, postar e fazer os stories (10 min)"},
 {d:"2026-12-16",id:"t-d12-gravar-n11",txt:"Ontem à noite: gravar o n:11. Hoje postar às 12h15 e compartilhar nos stories às 12h20"},
 {d:"2026-12-16",id:"t-d12-drive",txt:"Indicar as imagens do Google Drive (quando o conector estiver ligado) para trocar os tipos de b-roll indicados no painel pelas imagens reais"},
 {d:"2026-12-17",id:"t-d12-ec132",txt:"Antes de gravar o n:12: conferir o texto literal da EC 132/2023 (art. 149-A da CF) em planalto.gov.br/ccivil_03/Constituicao/Emendas/Emc/emc132.htm e ajustar a frase se divergir"},
 {d:"2026-12-17",id:"t-d12-img-n19",txt:"Post de imagem n:19: tirar a foto da mesa e montar no Canva ou Instagram (10 min), postar"},
 {d:"2026-12-20",id:"t-d12-img-n20",txt:"Post de imagem n:20 (notícia EY): conferir o link, tirar a foto e montar (10 min), postar"},
 {d:"2026-12-21",id:"t-d12-img-n21",txt:"Post de imagem n:21 (poste): tirar a foto do poste e montar o carrossel (10 min), postar"},
 {d:"2026-12-24",id:"t-d12-img-n22",txt:"Post de imagem n:22 (Natal): foto simples e montar (10 min), postar. Cadência leve"},
 {d:"2026-12-17",id:"t-d12-gravar-n12",txt:"Gravar o n:12 no carro parado (com a EC 132 conferida)"},
 {d:"2026-12-18",id:"t-d12-gravar-n13",txt:"Gravar o n:13 logo depois da corrida"},
 {d:"2026-12-20",id:"t-d12-lote1",txt:"Domingo, lote de 1 hora: gravar n:14, n:15, n:18 e n:16 (b-roll da marmita). Refilmar se precisar"},
 {d:"2026-12-22",id:"t-d12-insights1",txt:"Mandar pro Claude os prints de insights dos Reels da semana 1 (n:11 a n:14). Meta: 2 de 4 passarem de 399 views em 7 dias"},
 {d:"2026-12-23",id:"t-d12-voz-n16",txt:"Gravar a voz do n:16 no carro parado e passar o n:15 pelo social-media (sigilo)"},
 {d:"2026-12-23",id:"t-d12-prazo",txt:"Confirmar com o certificador o prazo de transição da ISO 9001:2026 (30/09/2029?) e a data limite de certificação na versão nova, antes de gravar o n:17"},
 {d:"2026-12-26",id:"t-d12-lote2",txt:"Sábado 26: gravar o n:17 (ISO 9001:2026), que sai dia 28 sem tempo de gravar (reunião do SGI); domingo 27 sobra de margem pra regravar"},
 {d:"2026-12-28",id:"t-d12-insights2",txt:"Mandar pro Claude os prints de insights dos Reels n:15 a n:18 (revisão rápida; n:17 posta hoje) (comparar duração: 30 s x 45 s x 60 s)"}
];
const GANCHOS=[
 ["Contrário","Excel não é o problema da sua empresa. É o que vem antes."],["Contrário","IA não vai roubar seu emprego. Quem usa IA, talvez."],
 ["Número","Tenho 10 agentes de IA trabalhando comigo. Esse é o que mais me salva."],["Número","1 planilha, 3 fórmulas, zero relatório manual."],
 ["Confissão","Preciso confessar uma coisa que aconteceu no trabalho essa semana."],["Confissão","Criei um software à noite, depois do CLT. Olha o que aconteceu."],
 ["Dor","Se você ainda copia dado de PDF pra planilha, assiste isso."],["Dor","Seu chefe pede o mesmo relatório toda segunda? Automatiza assim."],
 ["Curiosidade","Pedi pra IA fazer meu trabalho de uma semana. Deu nisso."],["Curiosidade","Ninguém te conta isso sobre virar gestor."],
 ["Antes e depois","Esse era meu relatório. Esse é o de hoje."],["Identificação","Posso te desanimar? Certificado não te promove."],
 ["Consequência","Uma emenda constitucional já permite pagar câmera com a contribuição de iluminação."],["Consequência","ISO 9001:2026: o checklist para chegar pronto na auditoria."]
];
const FINAIS=[["Pra ganhar seguidor","Me segue que amanhã eu mostro a parte 2."],["Pra salvarem","Salva pra usar na próxima segunda."],["Pra compartilharem","Manda pra aquele colega que ainda faz isso na mão."],["Pra seguirem a série","Me segue que nos próximos vídeos eu mostro cada agente por dentro."],["Pra aplicar no caso deles","Me chama no direct que eu te ajudo a aplicar isso no seu caso."]];
const REGRAS=["Texto da tela aparece no 1º segundo","Celular na mão, fora do escritório","Teleprompter perto da lente, pra não parecer leitura","Blusa escura, lugar claro, vertical 9:16","Termina com uma frase só (a do quadro “Falar no final”)","Legenda: copiar do painel, sem hashtag","Nenhum nome de cliente, contrato ou documento real na tela","Stories: no máximo 4 por dia, um com figurinha","Responder todos os comentários na 1ª hora"];

/* ---------- NOTÍCIAS: varredura diária (só os últimos 7 dias, mais recentes primeiro) ----------
   Campos de cada item: data (AAAA-MM-DD), titulo, fonte, link (URL real), resumo (1 linha), angulo (ideia de story/pauta).
   A rotina diária reescreve este array inteiro e atualiza NOTICIAS_ATUALIZADO. */
const NOTICIAS_ATUALIZADO="2026-12-15";
const NOTICIAS=[
 {data:"2026-12-15",titulo:"Cagece relança PPP de esgoto de R$ 6,3 bi em 104 cidades do Ceará: dois grupos apresentam propostas, leilão previsto para 16/12",fonte:"CNN Brasil",link:"https://www.cnnbrasil.com.br/infra/dois-grupos-apresentam-propostas-para-leilao-da-cagece/",resumo:"Depois de só 1 dos 5 blocos receber proposta em 30/06, o edital foi ajustado (conexão do usuário cabe ao poder concedente) e a nova rodada atrai dois grupos.",angulo:"Story: lição de modelagem, quando o leilão esvazia o problema quase sempre está no risco alocado, e 3 perguntas que um PMO faz ao ler a matriz de riscos de um edital."},
 {data:"2026-12-09",titulo:"Em União dos Palmares (AL), consórcio mais bem colocado na PPP de iluminação pública é desclassificado e recorre",fonte:"BR104",link:"https://www.br104.com.br/uniao-dos-palmares/economia/uniao-dos-palmares-licitacao-iluminacao-publica-recurso",resumo:"A licitação de cerca de R$ 91 milhões (25 anos, iluminação e usina solar) tem critério de menor contraprestação; o primeiro colocado foi desclassificado e entrou com recurso.",angulo:"Story: por que vencer no preço não basta (habilitação, proposta e documentos) e 3 itens que um PMO confere antes de entregar uma proposta de PPP, sem citar caso real."},
 {data:"2026-12-08",titulo:"Anthropic publica guia de campo para agentes de IA em empresas: aprovação e revisão de segurança travam mais que o protótipo",fonte:"Crypto Briefing",link:"https://cryptobriefing.com/anthropic-guide-ai-agents-production/",resumo:"O guia Notes from the Field propõe cinco fases para levar agentes à produção e recomenda tentar código simples antes de montar um agente.",angulo:"Story: o que esse guia ensina a quem faz PMO (aprovação, risco e controle antes do piloto) e um passo a passo de 3 telas para decidir se uma tarefa de documentação precisa mesmo de agente."},
 {data:"2026-12-03",titulo:"Planner Agent no Copilot Chat ganha atribuição de tarefas, resumo de pendências e memória (liberação a partir do início de dezembro)",fonte:"Microsoft Message Center (MC1539002)",link:"https://mc.merill.net/message/MC1539002",resumo:"Em planos básicos compartilhados, o agente atribui e reatribui tarefas, sugere tarefas pela atividade recente e faz catch-up opcional do que está pendente; exige licença Copilot.",angulo:"Story: tela do Planner com o prompt de catch-up semanal (o que está atrasado e quem é o dono) e o aviso de conferir o que a IA sugeriu antes de cobrar alguém."},
 {data:"2026-12-02",titulo:"OpenAI libera o agente Dots para o ChatGPT Plus (US$ 20) no mundo, com painel de atividade para acompanhar e parar tarefas",fonte:"TechCrunch",link:"https://techcrunch.com/2026/12/02/openai-rolls-out-dots-agent-to-chatgpt-plus/",resumo:"O agente roda em computador virtual próprio, lembra preferências de conversas anteriores, integra com mais de 10 mil apps e monitora páginas e contas; liberação gradual.",angulo:"Story: teste simples de PMO, pedir ao agente para monitorar uma página pública de normas ou editais e resumir mudanças toda semana, mostrando o painel de atividade e o que conferir antes de confiar."}
];

const START="2026-12-15", END="2026-12-28";
