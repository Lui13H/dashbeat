# DASHBEAT: AVALIAÇÃO FINAL DE DESIGN E PLANO DE CORREÇÃO

Corrija o design do Dashbeat com base na avaliação abaixo, feita no localhost em desktop, 768px e 375px. Este documento substitui qualquer pedido anterior sobre paleta de cores.

Nota atual: 6,5/10. Meta: 8,5/10.
Referências: Linear, Vercel e Raycast (interface quase toda neutra, com cor só onde precisa chamar atenção).

## STATUS DAS FASES
- [x] FASE 1: CORES (commit 3db1e4b v1.9.5 — tokens semânticos completos)
- [x] FASE 1.1: CORREÇÕES (commit 9c55434 v2.0.0)
- [x] FASE 2: GRÁFICOS (commit 9c55434 v2.0.0)
- [x] FASE 2.1: GRÁFICOS RESTANTES (commit 5636f21 v2.1.0)
- [x] FASE 2.2: CORREÇÕES E FUNDOS (commit 1ec0844 v2.2.0)
- [x] FASE 2.3: FUNDOS CORRIGIDOS E AJUSTES FINOS (commit 5028026 v2.3.0)
- [x] FASE 2.4: SOBRAS
- [x] FASE 3: TIPOGRAFIA
- [x] FASE 3.1: SOBRAS
- [x] FASE 4: CARDS E CONTROLES
- [x] FASE 5: CELULAR E NAVEGAÇÃO

## DECISÕES APROVADAS (fase 1)
- .hrt-btn.on (favorito ativo) → --accent-text (ícone ativo, não pico de gráfico)
- Hover/seleção de barras: normal=--accent-fill, hover=--accent-text, selecionado=--ink; pico vence no selecionado/hover por especificidade
- .pair em (posição como #47): --ink; .pair i (seta): --accent-text
- .ins .num e .jins .num: se índice do card (01, 02) → --ink-3; se dado → --ink
- .npm-ctx-item--warn: manter cor de estado existente (amarelo/vermelho), não cor do tema
- .wave rect.hot: --highlight só se pico/recorde; --ink se hover/filtro/seleção
- Texto da aba ativa dentro de .tabs: --on-accent (fundo passa a ser --accent-fill)
- --bg e --forest: saturação máx 12%; reduzir opacidade dos brilhos do fundo
- Botão "Limpar filtros" do topo: texto --accent-text, fundo --accent-soft, borda tema
- Slider Máquina do Tempo: trilha --accent-fill, bolinha --accent-text (WebKit e Firefox)
- Barras normais da onda: --accent-fill
- Tokens de fase 2 que usam tokens removidos: trocar agora pelo equivalente novo
- Remover tokens antigos só após grep zero em todos os arquivos (HTML, CSS, JS, tutorial.html)
- EVO_COLORS: mantido como está também na fase 2 (cada cor identifica uma banda)
- Todos os caminhos de applyThemeHue: slider, bolinhas, cor automática capas, restaurar padrão, carregamento

## REGRAS GERAIS
- Antes de editar, leia o código e me mostre um plano curto com os arquivos e seletores afetados. Os seletores citados aqui vieram do navegador; confirme cada um.
- Trabalhe uma fase por vez, com um commit por fase. Não faça push.
- Não mude cálculos, textos dos insights, login do Spotify nem dados salvos.
- O seletor "Cor do site" e a "Cor automática das capas" devem continuar funcionando pela variável --h.
- Se algum item já estiver resolvido, avise e pule.

## DECISÕES — FASE 1.1 (correções após v1.9.5)

### Cor base oklch
- Origem corrigida: `hsl(var(--h) 60% 64%)` (antes: `82% 50%`).
- Motivo: com `82% 50%` o azul h=244 produzia #5c7deb (azul-céu) em vez de #a09ffa (azul-violeta). Com `60% 64%` as saídas ficam: text≈#a09ffa, fill≈#7b73e8 em h=244.

### Mapeamento hsl(var(--h)) restantes
- Texto ativo/ícone (links, tabs ativas, faixas tocando, badges): `--accent-text`
- Fundo de item selecionado/chip: `--accent-soft`
- Barra de progresso, barras de fill: `--accent-fill`
- Borda de selecionado: `--accent-fill`
- Fundo de dark panel (npm-bg, mt-pg, pl-inner): MANTER como hsl(h,40%,7-10%)
- Bordas e scrollbars com opacidade ≤0.18: MANTER (estruturais neutros)
- .flm-tp-banda/album/genero: MANTER (hue shift intencional)
- Duração donut, Linguagem donut: MANTER (hue shift semântico para categorias)
- Brilhos coloridos em sombras: REMOVER

### Comportamento da tecla Esc
- Esc chama `document.body.click()` + `hideTip()` — fecha dropdowns e tooltips
- Esc NÃO chama `clearFilters()` e NÃO limpa filtro de ano
- Backspace (fora de modal e com filtros ativos) chama `clearFilters()`
- O texto do rodapé "Esc fecha filtros" é enganoso; filtro de ano fica ativo após Esc
- Decisão: não alterar o comportamento (backspace já é o atalho correto)

### .yc estados de barra
- `.yc.peak .b`: remover box-shadow colorido (highlight visual já é suficiente)
- `.yc.peak:hover .b`: `background: var(--accent-text) !important` (hover vence sobre pico)
- `.yc.peak.sel .b`: `background: var(--ink) !important` (selecionado vence sobre pico)
- `.yc:hover .b` e `.yc.sel .b`: remover sombras coloridas

### .hero card
- Fundo: `radial-gradient` leve com `var(--accent-soft)` + `var(--card-a)` (antes era saturado)
- Borda superior (::after): `color-mix(in srgb, var(--accent-fill) 25%, transparent)` a 50%
- Número gigante (.big): remover último stop escuro e o drop-shadow colorido

## DECISÕES — FASE 2 (gráficos)

### Fórmula oklch do heatmap
- Origem: `hsl(var(--h) 60% 64%)` (mesma correção da Fase 1.1)
- L vai de 0.28 (k=0) a 0.78 (k=1); C vai de 0.06 a 0.13
- Fallback HSL mantido para browsers sem suporte a oklch relativo

### Contraste do heatmap
- Substituir threshold fixo `k > 0.55` por comparação de razão de contraste
- `approxLum = L^2.4`; usar `'#fff'` se `1.05/(lum+.05) ≥ (lum+.05)/.052`, senão `var(--on-accent)`
- Células vazias: texto `var(--ink-3)`

### Scatter
- Pontos: todos → `style="fill:var(--accent-text)"` opacidade 0.55 (antes: dois tons diferentes)
- Linha da mediana: `stroke="var(--ink-2)"`, width 1.5, dasharray "4 3", sem drop-shadow
- Hotspot circle: `stroke="var(--accent-text)"`

### Cores de insight
- "Você é de álbum" (Origem donut): álbum=`var(--accent-fill)`, single=`var(--accent-text)`, compilação=`color-mix(in srgb,var(--accent-fill) 50%,var(--bg))`
- "Cada fase teve um dono" (V.strips): ticks → `style="fill:var(--accent-fill)"`, separadores mantidos (opacity 0.12)
- "O gosto mudou de banda" (V.cells): a1=`var(--ink)`, a2=`var(--accent-fill)`, outros: mantido
- "Metal lidera" (CSS .genres .genre-sub .fl): já em `var(--accent-fill)` pelo CSS

### EVO_COLORS
- Mantido como está (cada cor identifica uma banda)

## TABELA DE CONTRASTE — 9 MATIZES × 5 PAPÉIS (medido no navegador sobre #121215)

| hue  | --accent-text/bg | --accent-fill/bg | --ink-3/bg       | --on-accent/fill |
|------|------------------|------------------|------------------|------------------|
|   0° |      ~7.6–8.6   |      ~4.7–5.8   |     ~6.1–7.9     |     ~4.9–6.1     |
| (todos os 9 matizes ficam dentro dessas faixas medidas no browser)             |

Tokens NÃO alterados — valores reais são mais altos que a estimativa anterior (que usava fórmula `l^2.4` sobre fundo errado).
- `--accent-text`: 7.6–8.6 → passa AAA (≥7:1) em todos os matizes
- `--accent-fill`: 4.7–5.8 → passa AA texto (≥4.5) em todos os matizes
- `--on-accent` sobre fill: 4.9–6.1 → passa AA texto em todos
- `--ink-3`: 6.1–7.9 → passa AA em todos
- `--highlight` (#f0b04a) sempre AAA sobre --bg

## FASE 2.1: GRÁFICOS QUE FALTARAM (aprovado pelo usuário em revisão localhost)

### Status FASE 2.1
- [x] 1. Heatmap contraste: `l < .565 ? '#fff' : '#000'`
- [x] 2. Barras simples (longas, explícitas): `--accent-fill` sólido; barras divididas (duração, origem, explícitas): 4 opacidades 1/.70/.45/.25 com legenda
- [x] 3. Roscas Duração e Linguagem: mesmos tons calculados com `calc(--h ± offset)`; Origem: álbum=`--accent-fill`, single=`--ink-2`
- [x] 4. Genoma: 1ª metade `--ink-2`, 2ª `--accent-text`
- [x] 5. "Músicas por gênero" (Painel) e "Metal lidera" (Insights): `--accent-fill` sólido
- [x] 6. Escala oklch 5 tons para: Origem, V.cells, top-5 artistas e décadas; texto: `l<.565 → #fff, senão #000`
- [x] 7. "Suas favoritas" e "7 bandas": barras `--accent-fill`, números `--accent-text`
- [x] 8. "A playlist segue descobrindo artistas": rótulos fora das faixas, faixas 12% opacidade, Expansão=`--accent-fill`, Familiar=`--ink-2`, "#32%" → "32%"
- [x] 9. "A playlist cresceu em 7 fases": rótulos 1–7, nome no tooltip
- [x] 10. Scatter mediana: linha contínua 2px `--ink`
- [x] 11. Números brasileiros: "10.47%" → "10,5%" em todo o site

### Escala oklch de 5 tons (decisão de design)
```
L = [.35, .47, .59, .71, .85]
C = [.10, .13, .15, .12, .07]
Texto: L < .565 → '#fff', senão '#000'
Bloco "Demais" / "Média" mantém cor neutra
```

### Telas e janelas (FASE 3)
- 12. Fundo neutro (sat ≤12%): Playlists, Tiers, Histórico, Favoritas, Saúde, Criar imagem, Cor do site, tooltips, barra topo, rodapé, botões Banda/Artista e Álbum
- 13. Playlists em grade: cápsula vazia → esconder quando sem número
- 14. Histórico "Sua fase atual": padronizar cores nos cards (entrou=accent-text, sempre=ink-2, saiu=ink-3)
- 15. Histórico "Horário de escuta": todos os períodos em --accent-fill, maior em --highlight
- 16. Tiers: Esc fecha igual ao Histórico (sem fechar se menu/edição aberta)
- 17. "Cor do site": prévia mostra --accent-fill, --accent-text e --accent-soft

### Investigar sem alterar
- 18. "Músicas por gênero" Heavy Metal: tooltip mostra faixas dos artistas, não do gênero — confirmar causa
- 19. Rodapé "Esc fecha filtros": Esc não limpa filtro de ano; clarificar comportamento previsto

## FASE 2.2: CORREÇÕES E FUNDOS (pedido do usuário em 2026-12-23)

### A. GRÁFICOS
- [x] A1. Genoma ("O genoma da playlist"): ainda azul/roxo — 1ª metade: título, linha, pontos, fill e %s em --ink-2; 2ª metade: mesmos em --accent-text; fill 15% opacidade em ambas
- [x] A2. "A playlist segue descobrindo artistas": desfazer divisão P1/P2 — curva inteira em --accent-text
- [x] A3. Mesmo gráfico: rótulos cortados ("Expa", "Familia") — mostrar "Expansão" e "Familiar" inteiros; se não couber, usar 11px ou colocar ao lado, nunca cortar
- [x] A4. Mesmo gráfico: "62%" fica sobre o rótulo "Familiar" — mover para baixo, junto ao eixo
- [x] A5. Roscas de "Explícitas são minoria": Duração ainda ciano, Linguagem ainda rosa — usar --accent-fill com opacidades 1/.70/.45/.25 (como em "Como são as faixas"); Origem já está certa
- [x] A6. "O gosto mudou de banda": blocos ainda azul antigo — usar SH5/SHt; "Média do catálogo" neutro
- [x] A7. Pontos decimais: "17.7×" → "17,7×", "3.3 músicas" → "3,3 músicas" — procurar outros toFixed() exibidos na tela
- [x] A8. "Cobertura de álbuns" (Insights, card 14): lista sem estilo, textos grudados — usar formato de linha com barra: álbum+artista à esq, "15/15 · 100%" à dir, sem itálico, 8 primeiros + "+ N álbuns"

### B. FUNDOS NEUTROS (saturação máx 12%, luminosidade e transparência mantidas)
Valores medidos no navegador com --h 244:
- [x] B1. .toolbar (barra fixa do topo): L≈52%
- [x] B2. .modal (Favoritas, Saúde, Criar imagem, Cor do site): L≈52%
- [x] B3. .pop (menus Banda/Artista e Álbum) e botões que os abrem: L≈55%
- [x] B4. #evo-q (campo de busca): L≈57%
- [x] B5. #npm-bg, #npm-browse-hdr: L≈39% e 44%; .npm-pl-card e .npm-pl-card-cover: L≈30%
- [x] B6. #mt-pg, #mt-hdr, #mt-tabs-wrap (Histórico): L≈39%
- [x] B7. Fundo da tela Tiers, tooltips e rodapé

### C. TELAS
- [x] C1. Playlists em grade: cápsula vazia ao lado de "Todos os gêneros" — esconder quando sem número
- [x] C2. Histórico — padronizar etiquetas e chips: Entraram no top/Novas este mês → --accent-text; Sempre no top/Já na playlist → --ink-2; Saíram do top/Fora da playlist → --ink-3
- [x] C3. Histórico "Horário de escuta": 4 cores hoje → --accent-fill em todos, --highlight só no maior
- [x] C4. Tiers: Esc não fecha a tela — fazer fechar como no Histórico, exceto se menu/edição aberta
- [x] C5. "Cor do site": prévia mostra degradê antigo — mostrar 3 blocos: --accent-fill, --accent-text, --accent-soft

Não mude: cores S/A/B… em Tiers, ouro/prata/bronze do top 3, EVO_COLORS.

### D. INVESTIGAR E RESPONDER (sem alterar)
- [x] D1. "Músicas por gênero": tooltip de Heavy Metal mostra 313 (artistas), lista mostra 74 (gênero) — confirmar causa e propor correção
- [x] D2. Rodapé "Esc fecha filtros": Esc não limpa filtro de ano — clarificar comportamento previsto

## FASE 2.3: FUNDOS CORRIGIDOS E AJUSTES FINOS (pedido do usuário em 2026-12-23)

Tokens de superfície (definidos em :root):
- --surface-0: hsl(var(--h) 10% 4%)   /* barras fixas */
- --surface-1: hsl(var(--h) 10% 6%)   /* fundo de telas cheias */
- --surface-2: hsl(var(--h) 10% 8%)   /* janelas, menus, tooltips */
- --surface-3: hsl(var(--h) 10% 11%)  /* botões, campos e cards sobre eles */

### 1. FUNDOS
- [x] 1.1 .toolbar.bar-on: hsl(var(--h) 10% 4% / .88). Na tela a barra ainda aparece azul-escura. Veja se outra regra ou um pseudo-elemento está por cima.
- [x] 1.2 .modal, .pop, .dtool-drop e .tip: --surface-2, com a borda sutil atual
- [x] 1.3 .dbtn (Minhas Playlists, Análises, Exportar, Ferramentas, Tutoriais, Voltar, Atualizar): --surface-3
- [x] 1.4 Botões Banda/Artista e Álbum (ainda azulados), .evo-pick input, campos de busca e seletores: --surface-3
- [x] 1.5 #npm-bg: --surface-1. #npm-browse-hdr: --surface-0. .npm-pl-card e .npm-pl-card-cover: --surface-3
- [x] 1.6 #mt-pg, #mt-hdr e #mt-tabs-wrap: --surface-1. Os cards do Histórico: --surface-2
- [x] 1.7 #tiers-pg e #tiers-hdr: --surface-1. A área "Não classificados" ficou azul-escura: --surface-2
- [x] 1.8 Rodapé: --surface-0
- [x] 1.9 Blocos dentro das janelas (opções de Criar imagem, listas de Favoritas e de Saúde): --surface-3 ou transparente, nunca mais claro que isso

### 2. AJUSTES EM "A PLAYLIST SEGUE DESCOBRINDO ARTISTAS"
- [x] 2.1 "Expansão" e "Familiar" ficaram grandes demais (SVG ampliado) — reduzir até ~12px na tela
- [x] 2.2 "62%" encosta no "#287" — deixar pelo menos 6px entre eles ou juntar: "#287 · 62%"

### 3. DECISÕES DAS INVESTIGAÇÕES
- [x] 3.1 (D1) Tooltip de "Músicas por gênero": mostrar "Peso na playlist" (valor ponderado + %) e "Faixas com este gênero" (contagem bruta). Título da lista de artistas: "Artistas · faixas com este gênero"
- [x] 3.2 (D2) Rodapé: trocar "Esc fecha filtros" por "Esc fecha menus · Backspace limpa filtros"

## FASE 2.4: SOBRAS (pedido do usuário em 2026-12-23)

- [x] S1. Minhas Playlists, visão em GRADE: a cápsula do contador ao lado de "Todos os gêneros" continua visível e vazia. Provável causa: o atributo hidden está sendo vencido por um display no CSS. Garanta display:none quando não houver texto. Na visão em lista ela deve continuar mostrando o total (ex.: 573).
- [x] S2. Caixinha da música tocando, na barra do topo: fundo ainda azulado. Use --surface-3 e borda sutil. A linha de progresso continua em --accent-fill.
- [x] S3. Tooltip de "Músicas por gênero": mostra "74 13%", mas a lista mostra 12,9%. Use "74 · 12,9%".
- [x] S4. Histórico, "Em números": "~16.4h" vira "~16,4h".

## FASE 3: TIPOGRAFIA (pedido do usuário em 2026-12-23)

Escala única, no :root:
    --fs-xs: 11px; --fs-sm: 12.5px; --fs-md: 14px;
    --fs-lg: 18px; --fs-xl: 28px; --fs-2xl: 44px;

- [x] 3.1 Conversão no CSS e nos estilos criados pelo JS:
    - de 7 a 11px: --fs-xs
    - 11.5, 12 e 12.5px: --fs-sm
    - 13, 13.5, 14 e 14.5px: --fs-md
    - de 15 a 18px em títulos: --fs-lg. Em texto comum: --fs-md
    - 22px: --fs-xl
    - números dos KPIs: clamp(28px, 3vw, 44px)
    - ícones (coração, setas) não entram na escala: mantenha o tamanho visual
- [x] 3.2 Número gigante do total (hoje perto de 178px em 1150 de largura): clamp(72px, 9vw, 128px). Reduza a altura do card se sobrar vazio, sem desalinhar dos KPIs ao lado.
- [x] 3.3 Lugares abaixo de 11px e o que fazer em cada um:
    - .cov-b-nm e .cov-b-cnt (9px, 88 de cada): 11px, nome em no máximo 2 linhas com reticências e title
    - .lbl do treemap (7 e 7.5px): 11px. Se não couber no bloco, esconda e deixe só no tooltip
    - .yc .v e .yc .y (9.5px): 11px. Se os números sobre as barras se tocarem, mostre só o pico e o ano com hover ou selecionado. No eixo, mostre menos anos
    - .dna-svg text (9px) e .dna-axis-hint (8.5px): 11px. A legenda pode quebrar em mais linhas
    - .dec-art em, .dec-art span e .dec-lbl-stat (9 a 10.5px): 11px
    - .eyebrow e .wave-mode button (10.5px): 11px
    - "As Melhores · 572 faixas", no topo (10px): 11px
- [x] 3.4 Textos em SVG com viewBox: o que vale é o tamanho na TELA, não o font-size do código. Mínimo de 11px renderizados em 1150 e 1536 de largura.
- [x] 3.5 Aplique a mesma escala em: Insights simples e técnicos, Minhas Playlists, Favoritas, Tiers, Histórico, Gênero IA, Criar imagem, Baixar lista, Saúde, Cor do site, tooltips, menus e tutorial.html.
    NÃO altere as fontes das imagens exportadas (Cartões e Pôster).
- [x] 3.6 Hierarquia: título de card em 18px e peso 700. Texto de apoio em 12.5px e --ink-3. Números com font-variant-numeric: tabular-nums em listas, rankings e tabelas. Altura de linha: 1.2 em títulos e 1.5 em parágrafos.
- [x] 3.7 Nada pode vazar, cortar ou sobrepor por causa do aumento. Se faltar espaço, quebre a linha ou aumente a altura do card. Não diminua a fonte.

### ANOTAR PARA A FASE 5 (não fazer agora)
- "A playlist segue descobrindo artistas": em 375px, o gráfico encolhe e os cartões saem da tela. Deve empilhar em 1 coluna, gráfico em cima com largura total e cartões embaixo em 2 colunas. Em 768px, empilhar também.
- 375px ainda tem rolagem lateral (365 de largura visível para 504 de conteúdo). Em 768px passa 5px (758 para 763).

## FASE 3.1: SOBRAS (pedido do usuário em 2026-12-23)

- [x] S1. Cápsula vazia em Minhas Playlists (grade): medi no navegador e #npm-browse-count está com hidden=false, display:flex e texto "". Ou seja, a regra [hidden] do CSS está certa, mas o JS não marca hidden na visão em grade. Depois de todo ponto que muda o texto ou a visão, use: el.hidden = !el.textContent.trim(). Na lista, continua mostrando o total.
- [x] S2. #now-playing: na tela o fundo ainda parece azulado. Veja se outra regra (estado tocando, degradê ou sombra) vence o --surface-3.
- [x] S3. Saúde: "DE 100" encosta no número 96 dentro do anel. Deixe 4px ou mais entre eles, sem sair do anel.
- [x] S4. .cpk-title ("Cartões" e "Pôster de bandas") está em Arial. Use font-family: var(--body) e peso 700. Confira outros <button> sem font-family: inherit.
- [x] S5. Imagem exportada em Cartões: o número grande e o fundo ainda usam o azul antigo. Use os equivalentes de --accent-text e --accent-fill, já calculados se for canvas. Não mude layout nem fontes da imagem. Confira o tema Claro também.
- [x] S6. Insights simples, "Menos anos 90 com o tempo": ao lado de "2001 → 2005", a legenda quebra em 6 linhas. No rodapé dos cards, se a legenda ficar com menos de 140px, ela deve ir para baixo do número (flex-wrap: wrap; legenda com flex: 1 1 140px).

## FASE 4: CARDS E CONTROLES (pedido do usuário em 2026-12-23)

- [x] 4.1 Velocidade: o seletor "1x" se repete em quase todo card, mas vale para o site todo. No Painel, deixe só o da Máquina do Tempo. Nos Insights não há Máquina do Tempo, então mantenha UM seletor lá, no card "A playlist segue descobrindo artistas". Todos continuam ligados à mesma velocidade.
- [x] 4.2 "Animar" em cada card: vira botão de ícone de 32x32px (só o símbolo), com aria-label e title "Animar este gráfico". Durante a animação, mostre claramente como parar ou cancelar, como hoje. O botão com texto na "onda da playlist" também vira ícone.
- [x] 4.3 "Limpar filtros": mantenha só o da barra do topo. Remova as cópias de dentro dos cards. Exceção: se um filtro deixar um card vazio, a mensagem de vazio pode ter o botão.
- [x] 4.4 Cabeçalho único em todos os cards do Painel:
    - esquerda: sobretítulo (01 · LINHA DO TEMPO), título e, abaixo, a descrição em --fs-sm e --ink-3, sempre alinhada à esquerda
    - direita, na mesma linha do título e sempre nesta ordem: "Ver insight", ícone Animar, Tela cheia (se houver)
    - segunda linha: só os controles do próprio gráfico (Por ano/Por década, Bandas/Álbuns, Estilo, Cobertura/Faixas/Duração...)
    Hoje "Ver insight" e a descrição mudam de lugar de um card para outro. Estrutura sugerida:

    .card > header { display: grid; grid-template-columns: minmax(0,1fr) auto; gap: 4px 16px; align-items: start; }

- [x] 4.5 Cards sem controles não devem ter linha vazia no lugar deles.
- [x] 4.6 Espaçamento: padding de 20px em todos os cards, 16px entre cards e 16px entre cabeçalho e conteúdo. Raio de --radius nos cards e 12px nos blocos internos.
- [x] 4.7 "A playlist em partes" (Jornada): o 7º bloco fica sozinho na segunda linha. A partir de 1400px, use 7 colunas iguais. Abaixo disso, uma linha só com rolagem horizontal, scroll-snap e largura mínima de 170px por bloco, deixando parte do próximo visível.
- [x] 4.8 Insights técnicos: o card 09 deixa um buraco à direita. Faça ocupar as 2 colunas que sobram.
- [x] 4.9 Histórico: "Faixa viciante" fica sozinha numa linha de 3 colunas. Coloque lado a lado com "Em números", 1 coluna e 2 colunas. Se ficar apertado, "Faixa viciante" ocupa a linha inteira.
- [x] 4.10 Contorno animado do fundo: opacity .25, sem passar por cima de texto. Com prefers-reduced-motion, fica parado.
- [x] 4.11 Estados iguais em todos os botões: hover com fundo um passo mais claro, foco visível pelo teclado, ativo em --accent-soft com texto --accent-text, desabilitado com opacity .45.

NÃO MEXER: cálculos, textos dos insights, tooltips, comportamento de clique e filtro dos gráficos, EVO_COLORS e cores de Tiers.

### ANOTAR PARA A FASE 5 — 3.1/4 (não fazer agora)
- Genoma em 375px: os textos do gráfico aparecem com 7.5px e a legenda sai da tela. Empilhar as duas metades.
- "Artistas por década": as capas cortam na direita em 768 e 375px, e os botões do cabeçalho saem da tela em 375px.
- "Cobertura por álbum" em 375px: 6 colunas cortam os nomes. Usar 3 colunas.

## FASE 4.1: CONSERTOS (todas as larguras)
- [x] C1. [hidden] { display: none !important; } — .anim-restart aparece mesmo com hidden=true
- [x] C2. #npm-browse-count:empty { display: none; } — cápsula vazia em grade (JS não pode deixar espaço em branco)
- [x] C3. #tree-expand: só ícone, sem texto; aria-label e title "Tela cheia"
- [x] C4. Rodapé 100vw → 100%; corrigir margem negativa sem overflow-x:hidden no body
- [x] C5. "Por década": barras com --accent-fill sólido (sem degradê azul)
- [x] C6. Card 02 (participação): controles alinhados à esquerda como os demais
- [x] C7. Card 09 (evolução): "Ver insight" na direita do título (não na segunda linha)
- [x] C8. Genoma: legenda (Foco, Épocas…) em linha própria, largura total, abaixo do título
- [x] C9. "Adiciona em blocos": sem .wide; fazer ocupar as 2 colunas restantes
- [x] C10. Jornada <1400px: deixar parte do próximo bloco visível
- [x] C11. Cabeçalhos: 12px entre descrição e linha de controles

## FASE 5: CELULAR E TABLET
- [x] 5.1 Cabeçalho até 480px: título na linha inteira; "Ver insight" e Animar na linha de baixo sem sair do card
- [x] 5.2 Tutoriais no celular: vira cápsula vazia; mostrar a seta com aria-label
- [x] 5.3 Barra de botões: música tocando em linha inteira; 4 botões com larguras iguais abaixo
- [x] 5.4 #tm-speed em 360/320px: flex:1; min-width:0; padding:8px 0 nos botões
- [x] 5.5 Genoma até 600px: empilhar as duas metades, legenda em 2 colunas
- [x] 5.6 "Artistas por época": seletor na linha de baixo em 375px; rolagem horizontal interna até 768px
- [x] 5.7 "Cobertura por álbum" até 480px: 3 colunas
- [x] 5.8 Evolução: "Limpar linhas" permite quebra de linha
- [x] 5.9 "Quem dominou cada trecho": empilhar título, seletor com overflow-x:auto, dica
- [x] 5.10 "Segue descobrindo" até 900px: 1 coluna, gráfico em cima, cartões 2 colunas abaixo
- [x] 5.11 "Explícitas são minoria" até 600px: empilhar rosca+legenda e lista de textos
- [x] 5.12 Favoritas em 375px: min-width:0; max-width:100%; sem rolagem lateral
- [x] 5.13 Histórico em 375px: sem rolagem lateral; .mt-rec-time não vaza
- [x] 5.14 Tiers: letra (S, A…) em position:sticky; faixa ~44px de largura
- [x] 5.15 Botões de toque ≥40×40px até 768px (área clicável, não o desenho)
- [x] 5.16 Troca de aba Painel→Insights: ir para o topo; "Ver insight" leva ao card certo
- [x] 5.17 tutorial.html: "Acessar Ferramenta" visível sem rolar em 1366×768; cor do tema aplicada
- [x] 5.17a SYNC: metadados preservados; sufixo de edição ignorado; diff recolhido; dupes fundidas; auto-check pós-sucesso; restaurar condicional
- [x] 5.17b LAYOUT: gêneros ≤900px position:static; chapters grid responsivo (1200/900/600px)
- [x] 5.17c Botão Playlist: #dt-ouvindo dinâmico (login/logout); #dt-sync-restore hidden inicial
- [x] 5.18a SYNC: m completo preservado (m.x, m.ty, m.gs…); trava F aborta se campo se perder; confirmação no restaurar; checkboxes removidos; Deluxe/Remastered Version + Reissue adicionados
- [x] 5.18b DÉCADAS: dec-col por década em flex; ≤640px coluna única (rótulo + artes); 0 décadas escondidas em 320–1150px
- [x] 5.18c SYNC SyntaxError: 42 aspas tipográficas em isSuffixOnlyChange substituídas por aspas retas; tests/run-all.js criado (carrega sync.js real)
- [x] 5.18d DÉCADAS altura: grid 4col ≤640px (rótulo topo + 4 capas em linha); 882px em 390px (meta ≤900px)

## DIAGNÓSTICO
1. Cor (problema principal): --accent é hsl(h, 82%, 38%). No azul (h=244) o contraste sobre o card é 1,6 e no roxo (h=273) é 2,1. O mínimo para texto é 4,5.
2. O destaque (--h2 = h - 137.5) gera uma cor arbitrária: verde-limão no azul, vermelho perto de h=137. O verde também marca pico, top 3, números, posições e saúde, então perdeu o significado.
3. Há matizes demais sem função: ciano, azul, roxo, magenta e rosa em "Como são as faixas".
4. Gráficos com partes ilegíveis: heatmap, scatter e base das barras.
5. Texto pequeno (vários entre 7 e 9,5px) e apagado (--ink-3 tem contraste de cerca de 3,9).
6. Controles repetidos em cada card e cabeçalhos sem padrão.
7. Falhas em 375px e na troca de abas.

## FASE 1: CORES

### 1.1 Tokens
Remova a regra antiga (matiz - 137.5, brilho 95%, saturação -61.8%, brilho x 0.382). Liste todos os usos de --accent, --emerald, --emerald-d, --mint, --glow, --h2, --ember, --ember-d e das cores fixas no CSS e no JS. Depois migre para:

    :root {
      /* fallback */
      --accent-text: hsl(var(--h) 75% 76%);
      --accent-fill: hsl(var(--h) 65% 62%);
      --accent-soft: hsl(var(--h) 65% 62% / .14);
      --on-accent: #0b0b10;
      --highlight: #f0b04a;
      --ink-3: hsl(var(--h) 14% 62%);
    }
    @supports (color: oklch(from red l c h)) {
      :root {
        --accent-text: oklch(from hsl(var(--h) 82% 50%) .74 .13 h);
        --accent-fill: oklch(from hsl(var(--h) 82% 50%) .62 .17 h);
        --accent-soft: oklch(from hsl(var(--h) 82% 50%) .62 .17 h / .14);
      }
    }
    :root[data-warm-theme] { --highlight: #4cc9e0; }

Na função JS que aplica --h, e também no carregamento da página:

    const hue = ((Number(h) % 360) + 360) % 360;
    document.documentElement.toggleAttribute('data-warm-theme', hue >= 20 && hue <= 90);

Se algum gráfico usar canvas ou manipular a cor como texto no JS, leia a cor já calculada com getComputedStyle em um elemento, porque var() não funciona direto no canvas.

### 1.2 Mapeamento dos tokens antigos
- --accent, --emerald, --mint e --glow em texto, ícone, ponto ou marcador: --accent-text.
- --accent, --emerald e --mint em barra, slider, aba ativa ou botão principal: --accent-fill.
- --emerald-d em fundo de selecionado ou chip: --accent-soft. Em fim de degradê: remova o degradê.
- --ember e --ember-d em pico ou recorde de gráfico: --highlight. Em números grandes e posições: --ink. No top 3: --accent-text.
- --h2: apague quando não houver mais nenhum uso.
- Se um uso não se encaixar em nenhum caso, me pergunte no plano.

### 1.3 Onde usar cada cor
- --accent-text: links, ícones ativos, pontos, marcadores, top 3 do ranking e o nome "As Melhores" (#pl-filter-banner strong).
- --accent-fill: barras, sliders, aba ativa e botão principal, com texto em --on-accent. Não use texto branco sobre ele (contraste de só 3,8).
- --accent-soft: fundo de item selecionado e chips.
- --highlight: somente o pico ou recorde de um gráfico.
- --ink: números grandes dos Insights e posições como #47.
- Verde, amarelo e vermelho: somente estado (Saúde, erro, sucesso). O verde do logo do Spotify fica.
- "Limpar filtros": cor do tema, não azul fixo.
- Fundo e cards: saturação máxima de 12%. Reduza os brilhos coloridos do fundo.
- Proporção aproximada: 90% neutros, 8% tema, 2% destaque.

## FASE 2: GRÁFICOS
- Barras (anos, décadas, rankings): --accent-fill sólido, sem degradê até o preto.
- "Como são as faixas" e roscas dos Insights: --accent-fill com opacidade 1, .70, .45 e .25, sempre com legenda e valor em texto. "Explícitas" deve ter a mesma cor em todos os lugares.
- Genoma: 1ª metade em --ink-2, 2ª metade em --accent-text.
- Heatmap (#heat .hc): os números 24, 29 e 32 estão escuros sobre fundo escuro. Calcule t = valor / máximo:

    const l = .28 + t * .50;
    const c = .06 + t * .07;
    cell.style.background = `oklch(from hsl(var(--h) 82% 50%) ${l} ${c} h)`;
    cell.style.color = l < .55 ? '#fff' : 'var(--on-accent)';

  Células vazias continuam neutras. Mantenha um fallback em hsl.
- Scatter: pontos em --accent-text com opacidade .55 e linha da mediana sem brilho forte.
- "A playlist segue descobrindo artistas": os rótulos aparecem cortados ("Expa", "Familia"). Coloque-os fora das faixas, sem contorno preto nem neon, com as faixas a 12% de opacidade. Corrija também "#32%" para "32%".
- "Como cada banda cresceu": mantenha várias cores, pois cada uma identifica uma banda.
- Treemap: esconda o número nos blocos em que ele não couber com 11px e deixe-o no tooltip.
- Números: padronize no formato brasileiro (hoje aparecem "10.47%" e "52,7%"):

    valor.toLocaleString('pt-BR', { maximumFractionDigits: 1 })

## FASE 3: TIPOGRAFIA
Reduza os cerca de 18 tamanhos para esta escala, sem nada abaixo de 11px:

    --fs-xs: 11px; --fs-sm: 12.5px; --fs-md: 14px;
    --fs-lg: 18px; --fs-xl: 28px; --fs-2xl: 44px;

- Comece por .cov-b-nm, .cov-b-cnt e .dec-lbl-stat (9px).
- Número gigante do total de músicas: font-size: clamp(72px, 9vw, 128px).
- Se um texto não couber com 11px, quebre a linha ou use reticências com title. Não diminua a fonte.

## FASE 4: CARDS E CONTROLES
- Velocidade ("1x"): deixe só na Máquina do Tempo, já que vale para o site todo.
- "Animar" de cada card: botão de ícone de 32x32px no cabeçalho, com aria-label e title.
- "Limpar filtros": só o do topo. Remova as cópias dentro dos cards.
- Cabeçalho padrão, com "Ver insight" sempre no canto superior direito:

    .card { padding: 20px; }
    .card > header { display: grid; grid-template-columns: 1fr auto; gap: 4px 16px; }
    .card-ins-btn { grid-column: 2; grid-row: 1; }

  Confira se isso não quebra cards com estrutura diferente.
- Blocos da Jornada: hoje o 7º fica sozinho na linha. Use repeat(7, minmax(0, 1fr)) a partir de 1400px e, abaixo disso, uma linha com rolagem horizontal e scroll-snap.
- Insights técnicos: o card 09 deve ocupar 2 colunas para não deixar um buraco.
- Contorno animado do fundo: opacity .25, e parado com prefers-reduced-motion.

## FASE 5: CELULAR E NAVEGAÇÃO
- Em 375px, "Tutoriais" vira uma cápsula vazia. Mostre a seta com aria-label.
- Seletor #heat-cols em 375px: sai da tela e espreme o título. Empilhe o cabeçalho e use overflow-x: auto no seletor.
- Seletor #tm-speed em 375px: encosta na borda. Use flex: 1; min-width: 0; padding: 8px 0 nos botões.
- Elimine a rolagem horizontal da página em 768px e 375px. Confira os menus de Banda/Artista e Álbum, que passam da largura da tela. Não resolva só com overflow hidden no body.
- Área de toque mínima de 40x40px nos botões de celular, inclusive o coração.
- Troca de aba pelo menu: ir para o topo, pois hoje ela mantém a rolagem e cai no fim da outra aba. Exceção: "Ver insight" deve continuar levando ao card certo.
- tutorial.html: reduza o logo pela metade, para "Acessar Ferramenta" aparecer sem rolar no desktop, e aplique a cor do tema salva.

## NÃO MEXER
O funcionamento do hover e da seleção no gráfico de anos, os tooltips, o contorno de foco pelo teclado e a estrutura do painel Saúde já estão bons. Neles, só aplique as novas cores.

## FASE 5.1: CORREÇÕES PÓS-TESTE (320–1920px)

### A. CAUSAS CONFIRMADAS
- [x] A1. Rolagem lateral no Painel (365px visíveis, 507 de conteúdo em 375px): causador é .pop dentro de .ms-album. Fechado: display:none. Aberto até 600px: max-width:calc(100vw - 24px), alinhado para não passar da borda. Conferir também .ms-band em 320px.
- [x] A2. Mini player (#now-playing): .np-controls com opacity:0 mas pointer-events:auto cobre botões em ≤768px. Escondido: visibility:hidden + pointer-events:none. Em toque: controles não dependem de hover.
- [x] A3. "Artistas por década/época": .dec-wrap overflow-x:hidden com 729px em 299px visíveis (375px). Capas inacessíveis. Usar overflow-x:auto até 900px, scroll-snap por coluna, próxima parcialmente visível. Nas duas abas.
- [x] A4. "Quem dominou cada trecho" (#heat-cols): NÃO corrigido. Até 600px: empilhar sobretítulo+título (largura total), seletor (flex:1 por botão), dica. Hoje título ocupa 6 linhas e seletor sai do card.

### B. CELULAR E TABLET
- [x] B1. Barra do topo até 900px: música tocando em linha própria, 4 botões na linha seguinte com larguras iguais. "Ferramentas" cai sozinho em 768 e 375px.
- [x] B2. Legenda do Genoma: sai 48px do card em 320px e 8px em 1024px. Usar repeat(auto-fit, minmax(150px, 1fr)), min-width:0 e quebra de linha.
- [x] B3. Favoritas em 375px: janela ainda rola lateralmente (454px em 360). Encontrar filho com largura fixa ou white-space:nowrap; aplicar min-width:0 com reticências.
- [x] B4. Histórico em 375px: .mt-body passa 6px (366 em 360). Encontrar elemento e ajustar.
- [x] B5. Tiers em 375px: letra da fileira (S, A…) some ao rolar. O sticky foi aplicado na horizontal; o problema é vertical. Usar position:sticky; top logo abaixo do cabeçalho. Reduzir faixa de 72 para ~44px.
- [x] B6. "Segue descobrindo" em 375px: textos do gráfico < 11px. Aumentar altura e tamanho dos textos, mostrar menos marcações nos eixos.

### C. DESKTOP
- [x] C1. "Você adiciona em blocos" deixa coluna vazia à direita em 1150px. Verificar classes no DOM e fazer o card ocupar colunas 2 e 3.
- [x] C2. "Segue descobrindo": eixo direita, "30" destacado por cima do "30" normal. Esconder marcação normal quando a menos de 14px da destacada.
- [x] C3. Jornada em 1150px: cabem exatos 4 blocos e só aparece lasca do 5º. Deixar ~25% do próximo visível.

### D. TUTORIAL.HTML
- [x] D1. "Acessar Ferramenta" termina em 872px de altura em tela de 768px. Reduzir logo pela metade e espaços do topo até aparecer sem rolar em 1366×768.
- [x] D2. Botão ficou azul-escuro (hsl(h 82% 38%)), numa página toda verde. Aplicar --accent-fill com texto --on-accent, e cor do tema em títulos, abas, bordas e fundo. Sem tema salvo: verde padrão. Logo pode continuar verde.

### E. RESPONDER SEM ALTERAR
- [x] E1. Dois itens sumiram após [hidden]{display:none!important}: botão "Fixar top" no card Evolução e busca com filtros na visão em grade de Minhas Playlists. Eram para estar ocultos? Em que situação cada um deve aparecer?

### VERIFICAÇÃO
- document.documentElement.scrollWidth - document.documentElement.clientWidth deve ser 0 em 320, 360, 375, 414, 768, 1024 e 1366px.
- Mesma conta na área rolável das janelas Favoritas, Histórico e Tiers.
- Em 375px: abrir e fechar os menus Banda/Artista e Álbum.

## VERIFICAÇÃO
Ao fim da fase 1, faça os itens 1 e 2 e confira se a troca de tema funciona. Ao fim da fase 5, faça todos.
1. Teste --h em 0, 30, 55, 100, 155, 220, 244, 273 e 320, no Painel, nos Insights simples e nos técnicos.
2. Contraste mínimo: 4.5:1 em textos e 3:1 em barras e ícones. Os tons mais fracos das roscas são exceção, por terem legenda. Mostre uma tabela com os valores.
3. Teste em 1536, 1150, 768 e 375px, sem rolagem horizontal da página.
4. Confira os modais de faixa e de álbum, que não foram avaliados, e aplique neles as mesmas regras.
5. Confirme que filtros, animações, exportação, favoritos e troca de tema continuam funcionando, sem erros no console.
6. No final, entregue: o que mudou por fase, os arquivos alterados, o que ficou pendente e o que não conseguiu testar.

## FASE 5.2: REGRESSOES E ACABAMENTOS

### 1. REGRESSOES DA FASE 5.1
- [x] 1.1. renderDisc: grafico entra em modo mobile no desktop. Causas: (a) fallback 320 < 420 aciona mobile quando aba esta oculta; (b) niceStep sem 500 e 200 retorna 1 em playlists grandes no range mobile [2,4]; (c) renderDisc nao e chamado de animateInsights. Corrigir: fallback 0 + return antecipado; adicionar 500 e 200 ao array; chamar renderDisc de dentro do double-RAF em animateInsights; ocultar labels musicas/artistas no mobile.
- [x] 1.2. Favoritas: barra de busca encolheu para 32px. Trocar width:100% por flex:1 1 100% no .flm-search a <=480px.
- [x] 1.3. Tiers: faixa colorida desapareceu (align-self:flex-start encurtou) e sticky vertical quebrou (overflow-x:auto no ti-board criou scroll container). Remover overflow-x:auto do ti-board; mudar align-self para stretch no ti-label.

### 2. AINDA NAO RESOLVIDOS
- [x] 2.1. Favoritas: janela ainda rola lateralmente (454px em 360px). Adicionar overflow-x:auto no .seg-btns a <=480px e max-width:100% no .flm-ctrl-seg.
- [x] 2.2. Historico: mt-body passa 6px (366px em 360px). Corrigir mt-tabs com box-sizing:border-box; remover overflow-x:hidden do B4.
- [x] 2.3. Voce adiciona em blocos: deixa coluna vazia. Adicionar insId blocos ao card; data-ins no article; CSS grid-column:span 2 a >=1060px.
- [x] 2.4. tutorial.html: botao e fundos nao seguem o tema. Sobrescrever bg-base-100/200/300 e border-base-300 com hsl(var(--h,150)). Logo permanece verde.

### 3. ACABAMENTO NO CELULAR
- [x] 3.1. Barra do topo: botoes sem icone centralizado quando np-dock-slot vazio. Adicionar display:none em :empty; garantir align-items:center nos botoes.
- [x] 3.2. Legenda do Genoma: column-gap muito pequeno em 1024px. Adicionar column-gap:12px.
- [x] 3.3. Decadas: overflow-y:visible no A3 e coagido para auto, gerando scrollbar vertical. Trocar por overflow-y:hidden.
- [x] 3.4. 320px: botoes #heat-cols espremidos; nome do ranking sem reticencias. Adicionar min-width:0, padding reduzido e text-overflow:ellipsis.

### VERIFICACAO
- document.documentElement.scrollWidth - document.documentElement.clientWidth deve ser 0 de 320 a 1366px.
- Mesma conta em Favoritas, Historico e Tiers.


## FASE 5.3: TESTADOS NO NAVEGADOR E PENDENTES

### 1. CSS TESTADO EM 375px
- [x] 1.1. Favoritas — rodape .flm-foot (437px em 326px): flex-wrap:wrap, .sp:none, .gbtn:flex 1 1 auto a <=600px.
- [x] 1.2. Historico — .mt-nm estica .mt-col: min-width:0 na cadeia pai; .mt-nm display:block + ellipsis.
- [x] 1.3. Tiers — sticky na fileira inteira nao funciona: mover sticky para .ti-label-txt com top:112px a <=600px; .ti-label vira position:relative.
- [x] 1.4. Barra de botoes — grupo Playlist hidden ocupa 62px: .dtool-grp:has(>.dtool-trg[hidden]) display:none; a <=600px flex:1 1 0 em todos os botoes.
- [x] 1.5. Legenda do Genoma — celular: 2 colunas com minmax(0,1fr) e white-space:normal a <=600px.

### 2. AINDA FALTAM (correcao nao testada)
- [x] 2.1. Decadas em 375px: segunda fileira cortada (overflow-y:hidden). A <=900px: body e dec-wrap com altura automatica.
- [x] 2.2. Disc — #286 cobre #200 em 375px: esconder tick do eixo X a menos de ~62 SVG units do rotulo central (apenas mobile).
- [x] 2.3. Ranking em 320px: .row-nm-txt sem ellipsis. Aplicar min-width:0 + overflow:hidden + text-overflow:ellipsis + white-space:nowrap; capa para 28px.
- [x] 2.4. Heatmap em 320px: 4 rotulos se sobrepoem. A <=360px: mostrar apenas o primeiro e o ultimo.
- [x] 2.5. tutorial.html: botao Acessar Ferramenta com rgb(47,37,177). Trocar para oklch(from hsl(var(--h,150) 60% 64%) .62 .17 h) e color:#0b0b10. Scrollbar tambem verde: usar matiz do tema.

### 3. VERIFICACAO
- Acima de 900px nada deve mudar, exceto 1.4 (grupo vazio) e tutorial.
- Verificar em 320, 375 e 768px.


## FASE 5.4: ULTIMA RODADA — 4 ITENS

- [x] 1. REGRESSAO jhead: regras A4 nao eliminam scroll. A <=600px: .jhead align-items:stretch; .jhead>div width:100%; #heat-cols display:flex + box-sizing:border-box; #heat-cols button flex:1 1 0 + min-width:0 + padding 4px. Verificar com scrollWidth-clientWidth=0 em 375 e 414px.
- [x] 2. Decadas <=900px: capas cortadas e scroll vertical. Regra A3 substituta: #card-decades height:auto;max-height:none; .body flex:none;height:auto;overflow:visible; .decades e .dec-wrap height:auto;max-height:none;overflow-x:auto;overflow-y:hidden; .dec-matrix height:auto!important;grid-template-rows:none!important;grid-auto-rows:auto. Tambem remover o } espurio que ficou apos a regra A3.
- [x] 3. Decadas desktop (>900px), aba Epocas: terceira fileira cortada. Adicionar regra com :has(.dec-matrix-pairs) em @media(min-width:901px): card max-height:none;overflow:visible; .body overflow:visible; .dec-wrap overflow:visible.
- [x] 4. Tiers <=600px: .ti-label ainda 72px pois tiers.js seta inline style. Adicionar !important em width/min-width/flex na regra 1.3 do FASE 5.3.

### VERIFICACAO
- scrollWidth-clientWidth=0 em 320, 375, 414 e 768px no Painel e nos Insights tecnicos.
- Acima de 900px nada muda exceto item 3 (Epocas) e item 4 (Tiers).
- Nao testado na tela.


## FASE 5.7 (IMPLEMENTADA — BLOCOS A/B/C/D)

- [x] Em 320px com musica tocando em tela de toque, a pagina passa 16px para o lado.
  Duas causas:
  1. O bloco de titulo e artista do mini player (np-docked) nao encolhe abaixo de 130px.
     Correcao: min-width:0 ao #np-pill em docked.
  2. Os botoes .dec-tl-hrt.fv-hrt do card Decadas ultrapassam a borda em 320-360px.
     Correcao: min-width:0 no .dec-tl-row + 2 colunas via media query <=480px (FASE 5.8).

## FASE 5.8 (IMPLEMENTADA — BLOCOS A1–A3)

- [x] A1: Menus sem texto no celular (<=640px): spans dentro de .dtool-drop ficavam ocultos.
  Causa: .dbtn span{display:none} escondia spans em todos os .dbtn, incluindo os do dropdown.
  Correcao: adicionar .dtool-drop .dbtn span{display:inline-flex} como excecao no mesmo @media.
  Bonus: aria-label nos botoes icon-only da toolbar.

- [x] A2: Rolagem horizontal com filtro ativo (dec-tl-row overflow).
  Causa: .dec-tl-row sem min-width:0 — min-width:auto forçava largura alem do flex-basis.
  Correcao: min-width:0 no .dec-tl-row + 2 colunas via @media(max-width:480px) com !important.

- [x] A3: Teclado em .cov-bar e .dec-yr-row.
  Correcao: tabindex=0, role=button, aria-pressed, handlers keydown Enter/Space, focus-visible CSS.

- [x] A4: Contador da busca no multiselect.
  Correcao: atualizar foot-txt durante input com "X de Y encontradas".

- [x] A5: Aviso nos Insights (A playlist em partes) quando ha filtro ativo.
  Correcao: elemento #journey-filter-note + toggleado em renderJourney() via activeFilters().

## FASE 5.9 (IMPLEMENTADA — ITENS 1–4)

- [x] 1: Card "filtered-list-card" invisivel com listas longas.
  Causa: threshold:0.08 no IntersectionObserver exige 8% da altura visivel simultaneamente.
  Para Heavy Metal (11543px de card em viewport 521px) precisaria de 923px: impossivel.
  Correcao: threshold:0 + rootMargin:"0px 0px -40px 0px" (margem fixa, nao proporcional).
  Arquivo: js/scrollfx.js

- [ ] 2: Pagina pula ao fechar Minhas Playlists (PENDENTE — corrigido em v5.10).
  A posicao final e sempre a salva na ultima troca de aba, nao a posicao ao abrir.
  Causa real: o codigo de restauracao de scroll por aba roda DEPOIS do scrollTo no closeNpPage.
  Ver FASE 5.10 para a correcao real.
  Arquivo: js/script.js

- [x] 3: Aviso de filtro nos Insights nao aparece ao mudar filtro.
  Causa: renderJourney() nao e chamada pelo render() nas mudancas de filtro — era a unica
  funcao que atualizava #journey-filter-note.
  Correcao: extrair _updateJourneyNote(), chamar de render() e de animateInsights().
  Arquivo: js/script.js

- [x] 4: Contador de busca no multiselect fica travado apos limpar.
  Causa: foot-txt so era atualizado quando query era nao-vazia; ao limpar, mantinha
  "1 de 57 encontradas".
  Correcao: salvar texto original em ft._ftOrig antes do primeiro uso, restaurar quando
  query ficar vazia.
  Arquivo: js/script.js

## FASE 5.20 (commits locais — toolbar-altura-uniforme)

- [x] 1 Altura uniforme 40px: todos os botoes diretos da toolbar (.dtools > .dbtn,
  .dtools > .dtool-grp > .dtool-trg) com box-sizing:border-box; height:40px;
  padding-top:0; padding-bottom:0; justify-content:center; align-items:center;
  white-space:nowrap. SVG com flex:none.
  Arquivos: css/style.css

- [x] 2 Regras conflitantes removidas: .dbtn{padding:9px 11px} do bloco <=640px e
  .toolbar.bar-on .dtool-trg{padding:9px 11px} do bloco 1024-1360px removidos.
  Arquivo: css/style.css

- [x] 3 Visibilidade do texto por breakpoint:
  <=640px: so icone (seletor especifico .dtools > .dbtn/.dtool-trg em vez de .dbtn global)
  641-900px com filtro: so icone via :has(#dt-clear:not([hidden]))
  >=901px com bar-on: so icone (extendido do 1024-1360px para todos >=901px)
  Arquivo: css/style.css

- [x] 4 .tocar-actions: tocar-btn-play e tocar-btn-shuf com height:40px.
  Arquivo: css/tocar.css

- [x] 5 Botao Tutoriais: SVG de seta adicionado ao HTML; <=640px mostra so o SVG
  (span{display:none}) em vez do hack font-size:0 + ::after. Breakpoint 600->640px.
  Arquivos: index.html, css/style.css

- [x] 6 Menu Exportar/Ferramentas <=900px: .dtool-drop alinhado a direita (left:auto;right:0)
  para nao vazar a borda.
  Arquivo: css/style.css

PENDENTES:
- Testar botao Playlist ao sair e entrar no Spotify (login/logout ao vivo)
- Testar Exportar/Importar entre publicado (GitHub Pages) e local
- Confirmar 641-900px com filtro na tela real (prova headless limitada por minimum viewport)


## FASE 5.21 - toolbar: visibilidade de texto unificada + menus overflow (commit local)

**Problemas corrigidos (5 itens):**

1. Mistura texto/icone 1024-1360px com filtro: regra unificada oculta todos os spans juntos.
2. 901px com filtro gerava 2 linhas: regra has(dt-clear) estendida para 641-1360px.
3. 1440/1920px rolada ocultava texto: media query bar-on restrita a 901-1360px.
4. Menu Exportar 6px alem da borda: _positionDrop usa clientWidth e offset calculado em px.
5. Menu Ferramentas quebrava em 2 linhas: white-space:nowrap em .dtool-drop .dbtn.

**Regra unificada (css/style.css):**
- <=640px: so icone
- 641-1360px + filtro ativo: so icone
- 901-1360px + rolada (bar-on): so icone
- >=1361px: sempre texto

**Prova (iframes):** 44/44 casos OK - 11 larguras x 4 estados.
Botoes: 40px. Menus: margem >=8px dos dois lados. Barra >=901px: 65px (linha unica).

**Arquivos:** css/style.css (v5.21), js/script.js (v5.21)
**Testes:** 45/45 passaram


## FASE 5.22 - mini-player nas abas: descida e largura total no celular

**Problema:** Com o player encaixado em #np-dock-slot-tabs (.tabs-play), a pagina transbordava horizontalmente:
69px em 320px e 29px em 360px no topo; rolada, 111px em 320px, 71 em 360px, 41 em 390px, 1 em 430px.

**Correcao (css/style.css):**
  @media(max-width:640px){
    .tabs-play{flex-wrap:wrap;max-width:100%;min-width:0}
    .tabs-play #np-dock-slot-tabs:has(#now-playing){order:9;flex:1 1 100%;width:100%;min-width:0;margin:0}
    .tabs-play #now-playing{width:100%;max-width:100%;min-width:0;margin:0}
    .tabs-play #np-dock-slot-tabs #now-playing.np-docked #np-pill{width:100%;box-sizing:border-box}
  }

O player desce para baixo das abas (order:9) e ocupa 100% da linha.
#np-pill recebe width:100% nesse contexto para preencher o espaco disponivel.
Nao altera posicao salva, arrastar, nem visual em nenhum outro lugar.

**Prova (iframes):** 50/50 OK - 5 larguras (320, 360, 390, 430, 640px) x 5 slots x 2 estados.
Overflow = 0px em todos os casos.

**Arquivos:** css/style.css (v5.22)
**Testes:** 45/45 passaram


## FASE 5.23 - banco compartilhado de generos + correcoes visuais

### Visual (agent2)
A) Mini-player no header (<=640px): slot np-dock-slot-hd desce para linha propria abaixo do header (order:9; flex:1 1 100%). CSS do visual expandido (posicao absoluta, controles centralizados) sobrescrito por visual compacto padrao. Prova: 60/60 OK (6 larguras x 5 slots x 2 estados, overflow=0px).

B) Limpar filtros duplo: IntersectionObserver em #clear. Quando #clear.on esta visivel, dt-clear fica oculto. Quando #clear sai da tela, dt-clear aparece. Outros .clr-btn nao afetados.

### Banco de generos (agent1)
Diagnostico: o banco ja existia (Upstash Redis via KV_REST_API_URL/TOKEN em classify.js). Faltavam: endpoint dedicado de upload, cliente JS, e suporte em modo local.

api/genres.js (NOVO): POST {action:get} batch-fetch de ate 200 faixas. POST {action:put} batch-save com resolucao de conflito (flash>lite, mais generos>menos). Validacao completa. Rate limit 20/5 req/min. Sem autenticacao.

js/generos-banco.js (NOVO): fetchFromBank, saveToBank, shareLocalGenres. Funciona em modo local E proxy. Silencia erros.

js/gemini.js: fase 1 agora usa GenerosBanco.fetchFromBank (funciona sem proxy). Apos batch IA, salva no banco. Botao dt-share-genres. Modal mostra N do banco / N da IA / faltam N.

Armazenamento: Upstash Redis ja configurado. Sem nova conta necessaria. Limite gratuito: 256MB (~1.2M musicas) e 10K requests/mes.

### Versoes
css/style.css?v=5.23, js/script.js?v=5.23, js/gemini.js?v=5.23, js/generos-banco.js?v=5.23

### Testes
run-all.js: 47/47. banco.test.js: 25/25. Prova overflow: 60/60.

### Proxima task anotada
Fila da IA que continua sozinha: usa modelo fraco enquanto o forte recarrega, mostra situacao na tela em tempo real.

## FASE 5.24 — banco auto-query + player mobile (commit local, nao publicada)

### Player mobile (agent2)
A) Botao play oval (29x42px) no header docked <=640px: adicionado min-width:40px;width:40px;height:40px;flex-shrink:0 com !important a #np-playpause. Causa: flex container encolhia o botao apesar de width:42px!important da regra base.
B) Player 373px em 640px: adicionado width:100%;box-sizing:border-box ao slot #np-dock-slot-hd:not(:empty), e width:100%!important;max-width:100%!important;box-sizing:border-box!important ao #now-playing.np-docked no header. Removia o cap de 220px da regra generica .np-docked.
C) #clear 38px: adicionado .clr-btn{min-height:40px!important} dentro de @media(<=640px).

### Banco auto-query (agent1)
Problema: _runPhase1() so era chamada pelo usuario clicando "Genero IA". Localmente nunca disparava; no publicado nao disparava ao trocar de playlist.

Solucao: _runBankAutoQuery() independente da fila de IA:
- Filtra candidatos: exclui gaiManual, gaiModel===flash, e tracks vazios recentes (<2h via _bankCheckedAt Map)
- Busca GenerosBanco.fetchFromBank sem _useProxy()
- Aplica flash/lite com _applyResult; marca gaiFromBank=true
- Salva cache e dispara fx:refresh somente se houve mudancas (evita loop)
- Silencia excecoes

_waitBankThenAutoQuery(20): polling inicial, chama _runBankAutoQuery quando window.T populado.
Listener fx:refresh com debounce 500ms: re-consulta banco quando "Atualizar painel" ou troca de playlist.
_init(): chama _waitBankThenAutoQuery(20) sem gating de proxy (funciona local E producao).

api/genres.js: corrigido comentario sobre limite do plano free — 500K cmds/mes, 256MB (nao 10K).
tests/banco.test.js: +6 testes para _runBankAutoQuery (flash, lite, manual, flash-existente, vazio, server-off).

### Versoes
css/style.css?v=5.24, js/gemini.js?v=5.24

### Testes
run-all.js: 47/47. banco.test.js: 44/44 (incluindo 6 novos).

### Proximas tasks anotadas
1. Proteger /api/keys: embora nao exponha as chaves, endpoint retorna count+ordem sem autenticacao para origems permitidas. Avaliar se e necessario autenticar.
2. Fila da IA autonoma: usa modelo fraco (Lite) enquanto Flash recarrega, mostra situacao na tela em tempo real.

## FASE 5.25 — banco recebe e envia automaticamente (commit local)

### Bug critico: _applyResult nao salvava em _cache (agent1)
Problema: _runBankAutoQuery buscava 571 generos do banco, aplicava com _applyResult, mas localStorage ficava {}.
Causa: _applyResult() (linha 472) so atualiza os campos do objeto track (gai, gai_pct, gaiModel, gaiAt). Nao escreve em _cache. O fluxo da IA fazia isso explicitamente nas linhas 179/190, mas o banco nao fazia.
Correcao: apos cada _applyResult(), agora tambem: _cache[_ck(t.artist, t.title)] = { genres: entry.genres, model, at: Date.now() }. Aplicado em _runBankAutoQuery E em _runPhase1 (que tinha o mesmo gap potencial).

### fila automatica de envio ao banco (agent1)
js/banco-queue.js (novo, 219 linhas):
- add(items): filtra so Flash nao-manual nao-banco, deduplica, persiste em localStorage
- flush(): adquire soft lock (10s TTL), envia lotes de ate 50, retry exponencial
- Coordenacao entre abas via window.addEventListener('storage', ...)
- Envia apenas: {artist, title, genres, model, at} — sem dados pessoais
- IP so em memoria para rate limit (60s, nao persistido)

### card "N do banco · N da IA · faltam N" (agent1 — script.js)
renderGenres() computa bancoCount, iaCount, _genreStatusSuffix.
Mostra "banco indisponivel agora" quando _bancoStatus===offline e nao ha nenhum genero.
Botao refinar IA so aparece quando faltam > 0 (antes: quando genericOnly > 0).

### Remocao do botao #dt-share-genres (agent1 — gemini.js)
Funcao createDtShareBtn removida. Substituida por BancoQueue.add() em _processNext.
Texto informativo adicionado ao modal Genero IA.

### CSS ajustes (agent2 — style.css)
A) #clear 38->40px: class correta era .clear (nao .clr-btn da 5.24). Adicionado height:40px;min-height:40px;box-sizing:border-box diretamente na regra .clear (linha 150).
B) #np-dock-slot-filt-r vazio criava gap de 12px antes de #clear no mobile. Correcao: #np-dock-slot-filt-r:empty{display:none} (linha 2270).
C) #np-playpause 32x34px em alguns slots. Correcao: adicionado min-width:34px!important;flex-shrink:0!important na regra base #np-playpause (linha 694).

### Versoes
css/style.css?v=5.25, js/gemini.js?v=5.25, js/banco-queue.js?v=5.25

### Testes
run-all.js: 49/49. banco.test.js: 44/44.

## FASE 5.26 — normalização uniforme de chave no banco (commit local)

### Bug critico: fetchFromBank nao normalizava as chaves do servidor (agent1)
Problema: banco retornava 571 registros com chaves como "Metallica|One" (maiusculas).
_runBankAutoQuery buscava com _ck() = lowercase "metallica|one" — zero entradas encontradas.
Causa: generos-banco.js linha 58 fazia map.set(key, ...) sem normalizar; "key" vinha do servidor com maiusculas.
Correcao: map.set(_normStr(key), ...) — uma linha, resolve o Map inteiro.

### Outros pontos de chave verificados
- gemini.js _ck(artist,title): ja era lowercase, independente do banco — correto
- gemini.js _bankCheckedAt: usa _normStrBanco, identico ao _normStr — correto
- banco-queue.js _makeKey: era so .toLowerCase() sem NFD — corrigido para NFD + lowercase (consistencia)
- api/genres.js: grava E le com _normStr no KV — sem divergencia, sem migracao necessaria

### Servidor: sem migracao necessaria
api/genres.js usa _normStr para gravar ("gai:v1:" + normStr) e para ler. As 3.557 musicas existentes
continuam sendo encontradas. A resposta JSON usa a chave como veio no request (podendo ter maiusculas),
mas agora o cliente normaliza antes de inserir no Map.

### Alarme no console
Apos o fix, se banco retornar entradas e nenhuma for aplicada:
console.warn('[Dashbeat] banco retornou X entradas mas nenhuma foi aplicada — verificar normalização de chave')

### Remocao de codigo morto
_updateShareBtn() removida de gemini.js (elemento #dt-share-genres nao existe no DOM; funcao e 4 chamadas apagadas).

### Versoes
css/style.css?v=5.26, js/script.js?v=5.26, js/banco-queue.js?v=5.26, js/generos-banco.js?v=5.26, js/gemini.js?v=5.26

### Testes
banco-key.test.js: 21/21 (prova antes/depois da normalizacao).
run-all.js: 49/49. banco.test.js: 52/52 (+8 nomes dificeis: What If...?, acentos, &, apostrofo, pipe, Remastered).

## FASE 5.27 — card gêneros: abas Principal/Todos, origem persistida, sync legado (commit local)

### Task A: Toggle Principal/Todos no card de gêneros
- genreCardView (dashbeat:genres-view) salvo em localStorage; default: 'all'
- getTrackGenresPrimary: retorna só [[normGenre(gai_pct[0][0]), 1]]
- rows() usa primary match (t.gai_pct[0]) em modo 'primary'
- chip label mostra "Gênero (principal)" ou "Gênero (todos)" conforme o modo
- #genres-view: botões seg com aria-pressed sincronizados via renderGenres
- renderGenres usa getActiveGenres tanto no bucket-building quanto no withG

### Task B: gaiFromBank persistido no cache
- hydrate() restaura gaiFromBank de ce.fromBank: true→true, ausente→delete (undefined)
- _runBankAutoQuery e _runPhase1 gravam { ..., fromBank: true } no cache
- renderGenres: bancoCount (===true), iaCount (===false), unknownOrigin (==null)
- Dados legados sem fromBank em cache: exibe "N com gênero detalhado · completo"
- Quando há mix de origens conhecidas: "N do banco · M da IA · K sem origem"

### Task C: sync legado — uma vez por dispositivo
- _legacySyncBank: envia ao banco todos os tracks flash/não-manual via BancoQueue.add()
- BancoQueue.add já filtra: só flash, não-manual, não-banco (gaiFromBank falsy)
- flag catalogo-musical:banco-sync-done evita re-envio na mesma sessão/dispositivo
- chamado após _runBankAutoQuery no _waitBankThenAutoQuery

### Versoes (agent1)
js/script.js?v=5.27, js/gemini.js?v=5.27

### Testes (agent1)
run-all.js: 49/49.

## FASE 5.27 — fila IA autônoma: lock, session, bloqueio, status card (agent2 — commit local)

### Task D: gaiFromBank excluído das filas de IA
- _buildQueue/_buildQueuePhase2: `!t.gaiFromBank` adicionado ao filtro
- _buildQueue reclassify (fase 3): `!t.gaiFromBank` — banco-lite NÃO é rerefinado pela IA
- Resultado: tracks já classificados pelo banco não desperdiçam cota da IA

### Task E: Lock entre abas
- IA_LOCK_KEY = 'catalogo-musical:ia-lock', TTL 30s
- _acquireIaLock/_renewIaLock/_releaseIaLock/_startLockRenew (renova a cada 10s)
- startQueue/_waitCatalogThenStart: adquire lock antes de iniciar workers
- _stopQueue/_doFinish: libera lock
- Segunda aba que tenta iniciar recebe toast "Classificação já em andamento em outra aba"

### Task F: Limite de sessão (_sessionCount)
- SESSION_LIMIT = 200 classificações por sessão
- _applyResult: incrementa _sessionCount; ao atingir 200 chama pauseQueue() + toast
- startQueue/resumeQueue: zera _sessionCount (cada sessão começa do zero)

### Task G: window._geminiBlocked
- Setado em 'restricted', 'unauthorized', e quando todos workers têm noKey=true
- Resetado em startQueue/resumeQueue
- Usado por geminiQueueStatus() para expor estado ao card de gêneros

### Task H: Status da fila no card de gêneros
- window.geminiQueueStatus(): expõe { state, done, all, resetAt }
  states: 'running' | 'lite' | 'daily' | 'paused' | 'done' | 'blocked'
- script.js renderGenres: adiciona ao #gen-hint:
  "Classificando N de M" / "Modelo fraco ativo" / "Sem cota · volta às HH:MM"
  "Pausado (N/M)" / "Completo" / "IA bloqueada"

### Versoes (agent2)
js/script.js?v=5.27, js/gemini.js?v=5.27

### Testes (agent2)
run-all.js: 49/49. fila-ia.test.js: 36/36. banco-key.test.js: 21/21. banco.test.js: 52/52.

## FASE 5.19 (publicada 29/12/2026 — sync-aspas+decadas-altura)

- [x] 1 SYNC SyntaxError: 42 aspas tipograficas (U+2018/U+2019) em isSuffixOnlyChange usadas
  como delimitadores de string causavam SyntaxError e descartavam todo js/sync.js.
  Substituidas por aspas retas. Causa dos testes nao pegarem: test-sync.js copiava as funcoes
  em vez de carregar o arquivo real.
  Arquivo: js/sync.js

- [x] 2 tests/run-all.js: verifica sintaxe (node --check) em todos js/*.js, detecta aspas
  tipograficas como delimitadores, e executa testes funcionais carregando o js/sync.js REAL
  com mocks minimos via Function(). Sem dependencias externas.
  Arquivo: tests/run-all.js (novo)

- [x] 3 DECADAS altura <=640px: layout 2x2 causava 2064px em 390px. Substituido por
  grid 4 colunas com rotulo no topo (grid-column:1/-1) e 4 capas em uma linha.
  dec-pair{display:contents} para transparencia no grid. Resultado: 882px em 390px (meta <=900px).
  Aplica-se a aba Decadas (dec-matrix-pairs) e aba Epocas (dec-matrix:not(.dec-matrix-pairs)).
  Arquivo: css/style.css

PENDENTES:
- Testar botao Playlist ao sair e entrar no Spotify (login/logout ao vivo)
- Testar Exportar/Importar entre publicado (GitHub Pages) e local
- 640px Decadas: 1182px (acima de 900px; a meta era 390px, que esta OK)

## FASE 5.18 (commits locais — sync-m-completo+decadas-mobile)

- [x] 1 SYNC perda de dados: spotifyRows para faixas existentes usava { id } como m,
  descartando m.x (explicit), m.ty (album_type), m.gs (generos), m.p (cover) e quaisquer
  outros campos. Corrigido para Object.assign({}, localRow.m) — toda a fatia m é copiada,
  apenas n (posicao) e atualizado. Faixas novas continuam montadas do zero.
  Arquivos: js/sync.js

- [x] 2 SYNC trava F: antes de chamar syncDoUpdate, varre spotifyRows e compara cada m
  com o original. Se qualquer campo preenchido se perder, aborta com toast e log.
  Arquivo: js/sync.js

- [x] 3 SYNC restaurar com confirmacao: exibe dialogo com total de faixas e data/hora
  do backup antes de restaurar (antes agia na hora sem perguntar). Timestamps salvos em
  sync:undo-ts e sync:undo-persist-ts. Arquivo: js/sync.js

- [x] 4 SYNC checkboxes removidos: inputs disabled da secao "Diferencas de metadados"
  removidos (nunca tinham funcao). Lista de itens preservada. Arquivo: js/sync.js

- [x] 5 SYNC sufixos adicionados: isSuffixOnlyChange reconhece agora "(Deluxe Version)",
  "(Remastered Version)" e "- Reissue". Arquivo: js/sync.js

- [x] 6 DECADAS mobile: #card-decades usava scroll lateral em 320-390px porque
  dec-matrix era grid com colunas inline e overflow-x:auto ativo em <=900px.
  Correcao: dec-matrix vira flex (uma dec-col por decada); em <=640px flex-direction:column
  com rótulo a esquerda e artes a direita (grid 2 colunas dentro de dec-col).
  overflow-x:hidden em <=900px. 5/5 decadas visiveis em 320-1150px sem scroll lateral.
  Arquivos: css/style.css, js/script.js

PENDENTES (nao testados na tela nesta fase):
- Testar botão Playlist ao sair e entrar no Spotify (login/logout ao vivo)
- Testar Exportar/Importar entre publicado (GitHub Pages) e local

## FASE 5.17 (commits locais — sync+layout+botao-playlist)

- [x] 1 SYNC metadados: "Atualizar painel" preserva titulo/artista/album/ano do painel
  local para faixas existentes; apenas faixas novas recebem dados do Spotify.
  isSuffixOnlyChange() ignora diferencas de album que sao so sufixo de edicao especial
  (Remastered, Deluxe, Special Edition, Anniversary Edition, YYYY Remaster etc.).
  Secao "Diferencas de nome ou ano (nao serao alteradas)" recolhida por padrao,
  caixas desabilitadas (nao aplicadas). Arquivos: js/sync.js, css/sync.css

- [x] 2 SYNC duplicatas: mergeAndRemoveDupes() funde favorito (f) e etiquetas (t) da
  copia removida na sobrevivente, antes de remover. Criterio: maior score (fav+tags),
  desempate por posicao menor (n menor). Arquivo: js/sync.js

- [x] 3 SYNC auto-check: session key sync:checked marcada SOMENTE apos syncCheck()
  resolver com sucesso (retorna true). Falhas de rede, sem token ou sem playlist nao
  marcam a key, permitindo nova tentativa na proxima abertura. Arquivo: js/sync.js

- [x] 4 SYNC restaurar: #dt-sync-restore visivel apenas quando existe backup
  (sync:undo-persist ou sync:undo em localStorage). window.syncUpdateRestoreVisibility
  exposta para atualizacoes externas. Arquivos: js/sync.js, index.html

- [x] 5 LAYOUT gêneros ≤900px: .genre-wide .body > .genres recebe position:static;
  inset:auto; max-height:360px; overflow-y:auto em media(max-width:900px).
  Causa: classe .list tinha position:absolute;inset:0 global, colapsando o pai.
  Arquivo: css/style.css

- [x] 6 LAYOUT chapters: grid responsivo substitui overflow-x:auto com peek de 48px.
  Breakpoints: ≤1199px grid 12col; ≤900px span 6 (1os 4) / span 4; ≤600px col unica.
  padding-right:0; mask:none em ≤1199px. Arquivo: css/style.css

- [x] 7 BOTAO PLAYLIST: #dt-ouvindo mostra "Playlist" (openImport) quando nao logado
  e "Minhas Playlists" (openOrStartNpPage) quando logado; troca imediatamente via
  window._renderOuvintoBtn() chamada em boot e em ambos os ramos de renderSpAccountBar().
  Arquivo: js/script.js

PENDENTES (nao testados na tela nesta fase):
- Artistas por decada cortado no celular
- Testar Exportar/Importar entre o publicado (GitHub Pages) e o local

## FASE 5.16 (commit local — correcoes pos-teste 5.15)

- [x] 1 SYNC leitura vazia: fetchAllSpotifyTracks pedia so track(...) nos fields; endpoint
  /items retorna faixas em item.item (formato novo) OU item.track (legado). Corrigido para
  pedir ambos e usar item.item||item.track, igual a spotifyFetchPlaylistTracks em script.js.
  Travas A-F: total nao bate → aborta; lista vazia → nunca mostra diff; >20% removidas → 2 cliques;
  doUpdate re-verifica internamente; backup verificado antes de gravar; "Restaurar copia anterior"
  permanente em Ferramentas (nao expira em 60s). Arquivos: js/sync.js, index.html

- [x] 2 GENEROS altura / "Outras bandas" com filtro de banda: abordagem por breakpoint em vez de
  flex encadeado. <=900px: position:static + height:auto + max-height:360px scroll. >=901px: flex.
  "Outras bandas" agora aparece no modo plano (<=4 buckets) quando so filtro de banda ativo
  (nao exigia focusKey antes). Arquivo: css/style.css, js/script.js

- [x] 3 TRANSBORDO 320px cabecalho "Musicas no filtro atual": flex-wrap:wrap no div de controles
  do cabecalho a <=390px. Arquivo: css/tocar.css

- [x] 4 EXPORTAR/IMPORTAR — gemini-genres: chave catalogo-musical:gemini-genres adicionada ao
  KEYS e ao objeto exportado (genres.gemini). Stats: "N musicas com genero detalhado (IA)" e
  "N artistas com genero" separados. Import: gemini nao sobrescreve entrada local existente
  (prioridade ao dado ja classificado). Corrigido typo "itemns" → "itens".
  Arquivo: js/dataio.js

- [x] 5 AVISO GENERO GENERICO: warning aparecia so no modo multi-bucket e so em #genres
  (escondido pelo overflow). Agora aparece nos 3 caminhos de renderGenres (foco, plano,
  multi-bucket) e e inserido em #gen-hint (cabecalho do card, sempre visivel).
  Arquivo: js/script.js

## FASE 5.15 (commits locais 9b9dfd2 + 3642bf5 + C — correcoes pos-teste 5.14)

- [x] 1 REGRESSÃO gêneros vazio: align-self:start tornava .genre-wide height:auto →
  .body{flex:1} colapsava a 0px. Removido align-self:start; adicionado
  .genre-wide .body{display:flex;flex-direction:column} e
  .genre-wide .body>.genres{flex:1;min-height:0;overflow-y:auto}.
  Arquivo: css/style.css

- [x] 2 SYNC erro 403: sync.js usava /v1/playlists/{id}/tracks (403); corrigido para
  /items (mesmo endpoint de script.js). Erros em português simples; detalhe técnico
  no console. Checagem automática ao abrir funciona.
  Arquivo: js/sync.js

- [x] 3 TOCAR >100 faixas: removido queueRemaining (212 chamadas para Heavy Metal).
  PLAY_MAX=100 conservador. Sorteia entre TODAS antes de cortar no aleatório.
  Toast "Tocando as 100 primeiras/aleatórias de N".
  Limite em PUT /v1/me/player/play não está documentado na referência oficial
  do Spotify; 100 usado como valor conservador.
  Arquivo: js/tocar.js

- [x] 4 BARRA DO TOPO 2 linhas: em 1024-1360px com .bar-on (mini-player encaixado),
  nav buttons ficam só ícone (span oculto). Todos têm aria-label e title.
  Arquivo: css/style.css

- [x] 5 LISTA FILTRADA — botões no cabeçalho: ensureActions injeta antes de
  #filtered-list-hint. Singular "Tocar esta faixa". Cursor pointer em título.
  Arquivos: js/tocar.js, css/tocar.css

- [x] 6 EXPORTAR/IMPORTAR dados pessoais: dataio.js (novo). Botões em Ferramentas
  (#dt-data-export, #dt-data-import). JSON com versão; preview antes de baixar.
  Import aditivo com backup + undo 60s. Sem innerHTML com dados do usuário.
  Arquivos: js/dataio.js, index.html

- [x] 7 GÊNERO GENÉRICO: aviso discreto "N faixas têm só gênero genérico" no card
  de gêneros. Link "refinar com IA" dispara ferramenta existente (data-upd),
  sem iniciar classificação sozinho.
  Arquivos: js/script.js, css/style.css

## FASE 5.14 (commit local — correcoes pos-teste 5.13)

- [x] 1 SYNC: setPlaylistFilter preserva spotifyId no localStorage; expoe window._syncPlFilterName
  e window.syncLinkPlaylistId. syncCheck busca playlist por nome via /v1/me/playlists quando
  ID nulo; showLinkModal para seleção manual quando ambiguo. trySyncAutoCheck retry ate 15x.
  buildDiff detecta localDupes (mesmo ID repetido no painel). Botao renomeado para
  "Verificar mudancas". Corrigido md.el -> md.m em showLinkModal.
  Arquivos: js/sync.js, js/script.js

- [x] 2 TOCAR compact mobile: dbtn span{display:none} em <=640px escondia icone (estava
  em <span>). SVG movido para fora do span no botao compacto.
  Arquivo: js/tocar.js

- [x] 3 Toolbar 2 linhas em 1024-1360px: texto de #dt-clear e .tocar-compact-txt ocultos
  com display:none nessa faixa; padding reduzido. scroll-padding-top:80px.
  Arquivo: css/style.css

- [x] 4 Insights scroll pos npm: showTab insights->insights sobrescrevia _insightsScrollY
  com window.scrollY errado (body.npm-page-open overflow:hidden). Corrigido: so salva
  quando id != "insights" (transicao real de aba).
  Arquivo: js/script.js

- [x] 5 Generos com filtro: align-self:start em .genre-wide (evita stretch no grid);
  @media(max-width:480px) .genre-wide{min-height:0} (cascata sobrescrevia .chart);
  .genres-also-row com grid 3 colunas + .tr/.fl CSS para barras; "Outras bandas"
  adicionado ao modo nao-foco (filtro de banda).
  Arquivos: js/script.js, css/style.css

- [x] 6 Lista filtrada — cursor pointer e overlay com icone play em capa/titulo.
  Arquivo: css/style.css

- [x] 7 Logo tutorial: base da rotacao de matiz corrigida de 153 para 165 (verde ciano
  dominante da imagem e 165°, nao 153°); brightness(1.04) para compensar.
  Arquivo: tutorial.html

## FASE 5.13 (commit local — sync spotify, tocar filtro, ajustes genres/cobertura)

- [x] SYNC: sync.js + sync.css — detecta faixas adicionadas/removidas na playlist do Spotify,
  exibe banner discreto, modal de diff, atualiza painel, desfazer com barra temporária.
  Gancho: window._syncRows, window.syncDoUpdate. Botao: #dt-sync em Ferramentas.
  Arquivos: js/sync.js (novo), css/sync.css (novo), js/script.js, index.html

- [x] TOCAR: tocar.js + tocar.css — botoes "Tocar estas N" e aleatório no card filtrado,
  clicar capa/título toca a partir daquela faixa, Enter em faixa focalizada, destaque
  da faixa tocando, botão compacto ao lado de Limpar filtros. Max 100 URIs + fila do excedente.
  Gancho: tocarOnRender (fim de renderFilteredList), tocarNowPlayingChanged (poll NP),
  window.playFilteredTracks, window.nowPlayingId.
  Arquivos: js/tocar.js (novo), css/tocar.css (novo), js/script.js

- [x] AJUSTES gêneros: "Tambem aparece como" normaliza comparacao (evita duplicata "Metal").
  Barras de proporção na seção. Nova seção "Outras bandas com esse estilo" ao focar gênero.
  Click em banda filtra painel. Arquivo: js/script.js, css/style.css

- [x] AJUSTES cobertura mobile: cov-has-few toggle em #card-albums; @media 640px retira
  position:absolute quando poucos álbuns. Arquivo: js/script.js, css/style.css

- [x] AJUSTES genres height fill: .genre-wide .body flex-column; #genres flex-scroll.
  Arquivo: css/style.css

- [x] AJUSTES logo tutorial: saturate(1.4) no filtro do .logo-banner.
  Arquivo: tutorial.html

- [x] AJUSTES scroll closeNpPage: usar window.setTabScroll em vez de atribuição direta.
  Arquivo: js/script.js

## FASE 5.12 (commit local — espacos vazios v2, logo tutorial, scroll insights)

- [x] 1A: cov-few layout corrigido (grid-column:1/-1 no cov-wrap, capa 96px,
  barra de progresso, ano do album, "X de Y faixas"). Arquivo: js/script.js, css/style.css
- [x] 1B: card-profile min-height corrigido (seletor era #card-profile .chart,
  deveria ser #card-profile). Prof position:static para expandir com conteudo.
  Alinhamento de barras: .prof-card .pf-h{min-height:44px}. Arquivo: css/style.css
- [x] 1C: generos scroll interno ja existe via .list; .genre-wide{min-height:0}.
  "Tambem aparece como" nao repete root do bucket (knownKeys inclui sortedBuckets).
  Arquivo: js/script.js, css/style.css
- [x] 1D: Insights scroll separado por aba (_insightsScrollY). setTabScroll detecta
  aba ativa. hashchange ignora hashes de overlay. showTab restaura posicao correta.
  Card "Explicitas sao minoria": 3 donuts em linha, textos 2 colunas abaixo
  (splitClass split-donuts-top). Arquivo: js/script.js, css/style.css
- [x] 2: tutorial.html logo banner segue tema (hue-rotate); bg-spotify solido
  sobrescrito; .text-spotify, .border-spotify ja estavam corretos.
  Arquivo: tutorial.html

## FASE 5.11a (commit local — itens 1-4 de espacos vazios + plural)

- [x] 1: Cobertura por album vazia (#card-albums). Com banda de 1 faixa, lista de albuns
  ficava vazia (cards nao apareciam). Correcao: quando total <= 3 albums ou so singles,
  renderizar lista grande (.cov-few) com imagem 52px, nome, artista e contagem de faixas.
  Arquivo: js/script.js, css/style.css

- [x] 2: Musicas no filtro atual (#filtered-list-card). Com 1-3 faixas, card ficava com
  620px de altura quase vazia. Correcao: modo fl-large (.fl-large-row) para <= 3 faixas,
  removendo min-height do card. Arquivo: js/script.js, css/style.css

- [x] 3: Generos (#card-genres). Com filtro de banda/album e poucas categorias, adicionar
  secao "Tambem aparece como" listando generos brutos das faixas do recorte.
  Arquivo: js/script.js, css/style.css

- [x] 4: Como sao as faixas (#card-profile). Remover min-height do card via CSS override.
  Arquivo: css/style.css

- [x] plural: "0 album" -> "0 albuns"; "1 artistas" -> "1 artista"; "todas as 1 faixa"
  -> "a unica faixa". Arquivo: js/script.js

## FASE 5.11b (commit local — itens 6 e 7)

- [x] 6: DNA e Decadas ignoram filtros. Aviso ".chart-filter-note" inserido dinamicamente
  no .body do card quando ha filtro ativo que o card ignora.
  DNA ignora: banda, album, genero, etiqueta. Decadas ignora: banda.
  Helper _setCardFilterNote() adicionado antes de renderDecades.
  Arquivo: js/script.js, css/style.css

- [x] 7: KPIs celular colapsavam para 1 coluna em <=480px. Removida regra
  .minis{grid-template-columns:1fr} do bloco max-width:480px. Manteve 2x2.
  Arquivo: css/style.css

## FASE 5.11d (commit local — itens 9 e 10)

- [x] 9: Telas largas. max-width 1480px em telas >=1680px via media query.
  Arquivo: css/style.css

- [x] 10: hashchange ignorava hashes de overlay (#ouvindo-agora, #meu-top, #tiers),
  causando showTab("painel") e scroll errado ao ABRIR npm/meustop/tiers.
  Fix: hashchange listener agora ignora esses hashes.
  Tiers: setTabScroll(window.scrollY) antes do pushState para salvar posicao.
  Arquivo: js/script.js, js/tiers.js

## FASE 5.10 (commit local — itens A e B)

- [x] A: Pagina pula ao fechar Minhas Playlists e Historico.
  Causa real: hashchange (script.js:3799) chama showTab() -> requestAnimationFrame ->
  scrollTo(_panelScrollY) DEPOIS do closeNpPage/closeMeuTop. A posicao final sempre era
  _panelScrollY (salvo na ultima troca de aba), nao a posicao ao abrir.
  Correcao: ao fechar, setar _panelScrollY = _openScrollY para que o showTab restaure
  a posicao certa. Exposto como window.setTabScroll para o meustop.js usar.
  Removidas as mudancas de history.scrollRestoration (nao eram necessarias).
  Arquivos: js/script.js, js/meustop.js

- [x] B: Lista filtrada com 2 colunas em celular (<=480px), truncando titulos e etiquetas.
  Causa: @media(max-width:480px) forcava flex-basis=(100%-10px)/2 tambem para .fl-grid,
  deixando cada coluna com ~155px em 320px — estreito demais para o titulo, album e chips.
  Correcao: separar regra: .dec-tl continua 2 colunas; .fl-grid.dec-tl-row usa 100% (1 coluna);
  .fl-grid .fl-genre-chip: max-width:none para nao truncar.
  Arquivo: css/style.css


## FASE 5.28: REGRA 40% GÊNEROS + AUTO-SYNC PLAYLIST (2026-12-30)

### Agente 1 — card Músicas por Gênero
- [x] getTrackGenreKeys(t, mode): regra nova — Principal = gênero máximo + empates + ≥40%; Todos = todos os gêneros
- [x] PRIMARY_THRESHOLD = 40 como constante única em script.js
- [x] Card conta músicas (inteiros), não soma de pesos
- [x] Aba "Principal" é o padrão (localStorage default alterado)
- [x] Tooltip nas duas abas explicando a regra de contagem
- [x] _legacySyncBank reescrita: polling 10×500ms aguarda BancoQueue/GenerosBanco; compara com banco antes de enviar; aplica gaiFromBank=true nos que já estão no banco; só envia os que faltam; marca banco-sync-done com timestamp
- [x] 33 novos testes em tests/genres.test.js

### Agente 2 — Auto-sync playlist
- [x] js/auto-sync.js (novo): verifica snapshot_id Spotify a cada 10 min (setInterval + visibilitychange)
- [x] Tab lock TAB_LOCK_KEY TTL 60s entre abas
- [x] Mudança normal (≤20 tracks ou ≤10%): aplica automaticamente + toast "N entraram, N saíram" com Ver/Desfazer
- [x] Mudança suspeita (>20 ou >10% ou resposta vazia): modal de confirmação
- [x] Desfazer: snapshot salvo antes de aplicar; SyncHelper.restore() disponível
- [x] Novas músicas consultam banco de gêneros (NÃO disparam IA)
- [x] window._syncAuto exposto: checkNow, isEnabled, enable, disable, getLastCheck
- [x] css/sync.css (novo): toast + modal de confirmação
- [x] #sync-refresh-btn no header para verificação manual
- [x] 31 novos testes em tests/auto-sync.test.js (11 cenários, todos mockados)
- [ ] Toggle "Atualizar sozinho" na UI de Ferramentas (pendente — só via window._syncAuto por ora)

### Resultado final
- 51/51 testes passando no master
- Commits: merge(agent1/genres-5.28) + merge(agent2/autosync-5.28)

## FASE 5.29: AUTO-SYNC CORRIGIDO + _legacySyncBank DIAGNÓSTICO (2026-12-30)

### Agente 1 — auto-sync boot + botão + alerta suspeito
- [x] _waitForTokenAndCheck: aguarda window._spotifyToken (500ms×30) antes do check inicial
- [x] Mudança normal aplica direto, sem modal de confirmação
- [x] Toast sem "Desfazer"; removidos enable/disable/isEnabled/AUTO_SYNC_KEY
- [x] Resposta suspeita: retenta em 10s; se persistir → alerta com "Tentar de novo", "Fui eu que apaguei", "Avisar o dev"
- [x] "Fui eu que apaguei" oculto quando resposta vazia ou 0 músicas
- [x] "Avisar o dev": copia msg sem dados pessoais; fallback texto na tela
- [x] Alerta não repete por 24h por evento (dashbeat:weird-spotify-last)
- [x] #sync-refresh-btn: 40×40px área de toque, inline com #srcline, gira durante check
- [x] css/sync.css: keyframe syncSpin, layout flex com #srcline
- [x] window._syncAuto = { checkNow, getLastCheck } (sem enable/disable)

### Agente 2 — _legacySyncBank causa e correção
- [x] CAUSA A: _legacySyncBank nunca chamada — listener fx:refresh só chamava _runBankAutoQuery; _waitBankThenAutoQuery fecha antes de window.T estar pronto
- [x] CAUSA B: !_useProxy() bloqueava em localhost; fetchFromBank funciona sem proxy
- [x] Correção: _legacySyncBank agora aguarda window.T (15s) e window.BancoQueue/GenerosBanco (10s) com polling próprio; chamada adicionada ao caminho correto
- [x] Servidor falha → não marca banco-sync-done (tenta amanhã)
- [x] window.GenerosBanco confirmado como nome correto (linha 135 de generos-banco.js)
- [x] tests/legacy-sync.test.js: prova FALHA(5.28)→PASSA(5.29), 19 testes

### Resultado final
- 111 testes passando no master: 51 (run-all) + 41 (auto-sync) + 19 (legacy-sync)
- Commits: merge(agent1/autosync-5.29) + merge(agent2/legacysync-5.29)
- ?v=5.29: css/sync.css, js/auto-sync.js, js/gemini.js

## FASE 5.35: BUG CRÍTICO — CATÁLOGO NUNCA ENCOLHE (2026-12-31)

### BUG RAIZ CONFIRMADO
_buildSpotifyRows / uildDiff iteravam sobre spTracks (playlist aberta, ex: 70 músicas),
produzindo spotifyRows apenas com as faixas da playlist. syncDoUpdate(spotifyRows) então
substituía o catálogo inteiro (571 faixas) pelas 69–70 da playlist.

### PARTE 1 — Hotfix (branch hotfix/5.35, commit 7fae89f)
- [x] auto-sync.js: guard em _applyUpdate — se spotifyRows.length < catálogo.length → bloqueia
- [x] sync.js: mesmo guard em doUpdate
- [x] Publicado em origin/master sem nada da 5.34 junto

### PARTE 2 — Correção completa (3 agentes em paralelo)

#### Agente 1 — catálogo nunca encolhe (auto-sync.js + sync.js)
- [x] _getPlaylistRows(): lê last-playlist.ids e filtra o catálogo — independente de _syncRows
- [x] _buildFullCatalogUpdate(spTracks): ullRows = catalogRows.concat(newRows) — nunca remove
- [x] _applyUpdate agora recebe 
ewPlIds; last-playlist.ids atualizado só com IDs da playlist
- [x] sync.js doUpdate: constrói _fullRows = catalogRows + newExtra; usa IDs, não quantidade
- [x] Cenários 31–35 em tests/auto-sync.test.js (incluindo: 571 catálogo, saem 5, entram 600 → 1171)
- [x] Prova que guard de quantidade teria falhado (665 > 571); proteção por IDs é necessária

#### Agente 2 — TypeError, cleanup 929 tracks, gêneros
- [x] script.js layoutYears: guard if (!c) return; (TypeError quando YC.get(y) = undefined)
- [x] _cleanupExampleMix: detecta mix sem last-playlist (80%+ de ID-less = DEFAULT_RAW)
- [x] window.STORE = STORE exposto; gemini.js: if (window.STORE === null) return;
- [x] 
pmAnalyzePlaylistInPanel: setTimeout(() => dispatchEvent(new Event('fx:refresh')), 500)
- [x] Botão "Restaurar playlist original" removido do modal de import
- [x] imLoadPlaylists: fallback pl.tracks?.total ?? pl.items?.total ?? pl.total ?? pl.track_count ?? 0

#### Agente 3 — telas e UX
- [x] primeiros-passos.js: MutationObserver no npm-pl-list-view, patch .npm-pl-catalog
- [x] Cartão catálogo: total do catalogo-musical:v1, badge "No painel agora" / botão "Ver tudo"
- [x] Mobile: monkey-patch openOrStartNpPage para abrir coluna direita
- [x] primeiros-passos.css: grid 2 col mobile, 4 col ≥768px; botões 40px min-height
- [x] tutorial.html: reescrito "Como usar em 3 passos" (Entrar → Escolher → Ver painel)
- [x] index.html: redirect ignora usuários com OAuth ativo (_hasAuth)

### Resultado final
- 226/226 testes passando no master (run-all.js)
- ?v=5.35: sync.js, auto-sync.js, primeiros-passos.js, primeiros-passos.css
- ?v=5.35.2: script.js, gemini.js (atualizados pelo agente 2)
- Worktrees removidos

### PARTE 3 — 10 ajustes pós-testes de browser (2026-12-31)
1. [x] writeStore: guard estendido — protege data E álbum contra qualquer mudança (não apenas ano→completo)
2. [x] Cartões da tela "Qual playlist?" amassados → grid-auto-rows: max-content em .pp-pl-grid
3. [x] "0 músicas" → trocar para items?.total ?? tracks?.total em 3 lugares (renderGrid, npmShowPlList, imLoadPlaylists)
4. [x] "Esta playlist é só um exemplo" não aparece quando há perfil OAuth
5. [x] window.T atualizado em _refreshViews() após cada mudança de T/BY_PLAYLIST
6. [x] Card de gêneros re-renderizado quando banco retorna dados (cardRender('genres') em gemini.js)
7. [x] Limpeza 929→571: título normalizado (remove " - sufixo") + duração ±15s
8. [x] "Trocar playlist" abre sempre na lista (npmNavBackToList exposto + chamado)
9. [x] Modal de ordem: "Na ordem da playlist" (padrão) e "Na ordem em que adicionei"
10. [x] "Ver tudo" fecha a página NPM; badge "No painel agora" na playlist ativa; catálogo mostra "N músicas"
- 238/238 testes passando (run-all.js)
- ?v=5.35.3: script.js, gemini.js, primeiros-passos.js, primeiros-passos.css
