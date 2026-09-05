<!--
IDENTIDADE VISUAL DO PORTFÓLIO
Versionado junto do código — mesma prática usada na CPU Didática.
Fonte original: PORTFOLIO-IDENTITY.md (Richard de Assis, 2026-09-05).
-->

# Identidade Visual — Portfólio Pessoal

O acento se comporta como **um sinal num barramento**: fica apagado até que algo
o ative, então percorre um caminho específico e claro. O acento nunca é
decoração ambiente — ele sempre marca *um* ponto de decisão (o link que se
quer clicado, o projeto que se quer aberto, o estado de foco do teclado).

## Princípio central

Cor marca ênfase, não decoração. Um ponto de ênfase por vez, por região da tela.

Hierarquia visual vem, nesta ordem: 1) tipografia (tamanho/peso) → 2) espaço em
branco → 3) posição → 4) cor.

## Cor

Tokens em `src/styles/tokens.css`. Fundo quase-preto neutro-frio (`#0D0F10`,
nunca slate/navy padrão), único acento saturado (`#3DFF9E`) usado só em
sublinhado de link ativo, glow de hover, borda de card em hover — nunca em
área grande, nunca em repouso.

## Tipografia

Duas famílias com papéis fixos: **Urbanist** (300–500) para display/UI,
**JetBrains Mono** (400–500) para dado/código (stack técnica, datas, métricas,
links). H1 em peso 300 — mais leve que o corpo — é o principal sinal de
intenção tipográfica. Nada em caixa alta.

## Forma

Borda 1px sempre, raio pequeno (8–12px), sem sombra de elevação. Profundidade
vem da diferença `--surface`/`--bg` e de glow de hover (nunca de repouso).

## Layout

Hero assimétrico (alinhado à esquerda). Grid de projetos nunca em múltiplos de
3 uniformes — tamanho de card varia por relevância. Sem badge genérico acima
do H1. Footer minimalista, contato direto em mono.

## Proibições

Segundo hue de acento · gradiente azul→roxo · box-shadow cinza · borda 2px ·
hero centralizado com badge · grid de 3 cards uniformes · caixa alta · título
peso 600+ · ícone de emoji · preto puro ou slate/navy do Tailwind · glow fora
de hover/focus · Inter/Poppins/Space Grotesk/Geist como fonte de UI.
