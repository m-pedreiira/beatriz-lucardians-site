# Requisitos

Este arquivo começou em 2026-11-26. As funcionalidades que o site já tinha antes disso ainda não estão descritas aqui.

## R1 — Mensagem pronta no WhatsApp

**Situação:** implementado (2026-11-26)

Ao clicar em qualquer link de WhatsApp do site, a conversa abre com esta mensagem já escrita:

> Olá, Dra. Beatriz! Vim pelo seu site e gostaria de saber mais sobre a consulta.

**Critérios de aceite**

- Vale para todos os links de WhatsApp: cabeçalho, menu do celular, abertura, chamada para contato, cartão de contato e rodapé.
- A mensagem não é enviada sozinha: a pessoa pode editar e precisa tocar em enviar.
- O texto fica em um único lugar (`lib/site.ts`).

## Requisitos gerais (valem para R2 a R8)

- Identidade visual, textos, links e funcionalidades existentes preservados.
- Funciona em celular, tablet e desktop, sem sobreposição e sem texto pequeno demais.
- Todo efeito ao passar o mouse tem equivalente por toque e teclado, com elementos semânticos e foco visível.
- Animações curtas, respeitando "reduzir movimento".
- Nenhuma foto, vídeo ou imagem de banco é adicionada: os arquivos vêm do dono do projeto.

## R2 — Layout mais compacto

- A abertura (hero) cabe inteira na primeira tela do computador, com a foto sem corte: textos e foto se ajustam à altura da janela.
- As demais seções ficam mais baixas, com os espaçamentos centralizados em variáveis de CSS.

## R3 — Menu

- Itens, nesta ordem: Sobre, Atendimentos, Galeria, Procedimentos, Perguntas frequentes, Contatos.
- Menu sanduíche em telas menores. Ao clicar, o título da seção fica visível logo abaixo do menu fixo.
- Em telas de computador a partir de 730 px de altura, cada seção cabe inteira na tela depois do clique, exceto Sobre e Procedimentos, que continuam para baixo. As demais seções preenchem a tela, sem mostrar o começo da seguinte, exceto Perguntas frequentes, que deixa aparecer o topo do cartão de contato.

## R4 — Linha do tempo interativa (Atendimentos)

- Uma fase em destaque por vez, escolhida por clique, toque ou teclado.
- Começa em "Infância" ao abrir o site e sempre que "Atendimentos" é escolhido no menu.
- Fica claro que dá para clicar: cada ponto da linha mostra uma miniatura da fase, há setas para a fase anterior e a próxima, e a frase "Clique em uma fase para conhecer" aparece acima da linha.
- As 7 fases e seus textos atuais, sem reescrever. Texto de no mínimo 16 px no celular.
- No celular, o espaço acima da ilustração é igual em todas as fases (o mesmo de "Infância").
- A linha do tempo nunca mostra barra de rolagem. A partir da largura de tablet, as 7 fases cabem lado a lado; no celular, desliza com o dedo.

## R5 — Galeria

- Fica antes de Procedimentos.
- Carrossel com a foto do centro em destaque e as vizinhas ao lado, com fotos e vídeos a partir de uma lista de dados e carregamento sob demanda.
- Passa sozinho, mesmo com o mouse em cima, com botão de pausar. Espera durante o uso por teclado e com a foto ampliada, e não passa quando há "reduzir movimento".
- Navegação por setas, pontos, arrasto (mouse ou dedo) e teclado.
- Imagem abre ampliada; fecha por botão, Esc ou clique fora.
- O vídeo do centro começa sozinho, sem som, quando a galeria está na tela, e o carrossel só passa quando ele termina. O botão de pausar para o vídeo e a rotação.
- Com "reduzir movimento", ou quando o aparelho bloqueia o início automático (ex.: modo de pouca energia do iPhone), aparecem a capa e o botão de tocar.
- Ao ampliar, o vídeo tem controles e começa a tocar com som, porque a pessoa clicou nele.

## R6 — Procedimentos em cards

- Cada card mostra ícone e título; a descrição completa aparece ao passar o mouse ou por clique, toque, Enter ou Espaço.
- Ícones de traço fino, de uma única biblioteca. O card aberto não cobre vizinhos nem corta texto.
- Os cards abertos por clique ou toque continuam abertos até serem clicados de novo; abrir um não fecha nem desloca os que estão acima.
- A tela nunca rola para cima sozinha. Só desce, o mínimo necessário, se a descrição aberta passar do fim.

## R7 — Perguntas frequentes

- Só as perguntas aparecem de início. Várias respostas podem ficar abertas; cada uma fecha quando clicada de novo (decisão de 2026-12-01: "uma por vez" fazia a tela pular no iPhone).
- Abre e fecha somente por clique, toque, Enter ou Espaço (passar o mouse não abre).
- A tela nunca rola para cima sozinha: a pergunta clicada abre para baixo. A tela só desce, o mínimo necessário, se a resposta passar do fim.

## R8 — Foto do hero

- Sem ampliação por IA, filtros ou edição de aparência.
- Servida em vários tamanhos e formatos modernos a partir de um arquivo original.

## R9 — Sobre e fotos no celular

- No celular, a ordem em "Sobre" é: título, foto, texto.
- No celular, a foto da abertura e a de "Sobre" são pequenas, em torno de 40% a 45% da largura da tela (referência: site do Dr. André Rufino).
- O link do currículo se chama "Currículo Científico (Lattes)".

## R10 — Botões da abertura

- No celular, a ordem é: texto, linha divisória com os destaques (UFMG, CRO e odontologia inclusiva) e depois "Conversar no WhatsApp" e "Conheça a Dra. Beatriz". No computador a ordem não muda.
- Os botões de WhatsApp da abertura e do menu usam um verde escuro com texto claro, com contraste que não deixa o botão parecer desativado.

## R11 — Dificultar a cópia de fotos e vídeos

**Situação:** implementado (2026-12-09)

**Critérios de aceite**

- Clicar com o botão direito, ou segurar o dedo, em uma foto ou vídeo não oferece salvar ou copiar.
- Arrastar uma foto para fora do site não funciona.
- O player do vídeo ampliado não mostra a opção de baixar (nos navegadores que permitem escondê-la).
- A aparência e o uso do site (clicar, ampliar, arrastar o carrossel) não mudam.

É uma barreira para o visitante comum, não uma proteção total: prints e as ferramentas do navegador continuam funcionando.
