# Daily Usage — Landing Page

Página de apresentação do app **Daily Usage** (Android), feita em **HTML + CSS + JavaScript puro** (sem build step), pronta para publicar no **Vercel**.

## Estrutura

| Arquivo | Função |
| --- | --- |
| `index.html` | Estrutura da página (header, hero, widget, recursos, instalação, rodapé) |
| `styles.css` | Estilos + tema claro/escuro (cores do app) |
| `main.js` | Renderiza recursos/passos, controla o idioma (i18n) e o tema |
| `favicon.svg` | Ícone do app |

As **traduções** ficam no objeto `I18N` do `main.js` (idiomas: `pt`, `en`, `es` e `fr`). Para atualizar textos, versão, recursos ou passos, edite esse dicionário e os textos fixos (marcados com `data-i18n`) no `index.html`.

## Como rodar localmente

```bash
# dentro da pasta apps-showcase
npx serve .
# ou
python3 -m http.server 8080
```

## Como publicar no Vercel

### Opção A — Arrastar e soltar (mais rápido)
1. Acesse https://vercel.com/new
2. Arraste a pasta `apps-showcase` para a página (ou clique em **Browse**).
3. O Vercel detecta o site estático automaticamente (sem build command).
4. Clique em **Deploy**.

### Opção B — Via Git (recomendado)
1. Suba esta pasta para um repositório no GitHub.
2. Em https://vercel.com/new, clique em **Import** e escolha o repositório.
3. Framework preset: **Other** (ou "Static"). Build command: *(vazio)*. Output directory: `.`.
4. Clique em **Deploy**. Cada `git push` gera um novo deploy automaticamente.

### Opção C — Via CLI
```bash
npm i -g vercel
vercel          # na pasta apps-showcase, siga o assistente
vercel --prod   # para produção
```

> O arquivo `vercel.json` incluído é opcional e apenas ativa `cleanUrls`.

## Identidade visual

A paleta segue as cores do **Daily Usage**:

| Elemento | Tema claro | Tema escuro |
| --- | --- | --- |
| Fundo (`bg`) | `#F4F6FB` | `#0F1320` |
| Cartão (`card`) | `#FFFFFF` | `#1A2033` |
| Texto principal | `#141A2B` | `#F1F3FA` |
| Texto secundário | `#5F6780` | `#A3AAC2` |
| Destaque (`accent`) | `#5B5BF0` | `#8F8FFF` |

O tema claro/escuro é detectado automaticamente e também pode ser alternado pelo botão no cabeçalho (a preferência fica salva no `localStorage`).

## Idiomas

O site está disponível nos idiomas do app: **Português, English, Español e Français**. A detecção é automática (pelo idioma do navegador) e também há um seletor no cabeçalho com a opção **Auto**.
