# Apps Showcase

Dashboard simples para expor meus aplicativos. Feito em **HTML + CSS + JavaScript puro** (sem build step), pronto para publicar no **Vercel**.

## Como rodar localmente

Basta abrir o `index.html` no navegador, ou servir a pasta com qualquer servidor estático:

```bash
# dentro da pasta apps-showcase
npx serve .
# ou
python3 -m http.server 8080
```

## Como publicar no Vercel

### Opção A — Arrastar e soltar (mais rápido)
1. Acesse https://vercel.com/new
2. Arraste a pasta `apps-showcase` para a página (ou clique em **Browse** e selecione a pasta).
3. O Vercel detecta o site estático automaticamente (sem build command).
4. Clique em **Deploy**. Pronto.

### Opção B — Via Git (recomendado, para atualizar com `git push`)
1. Suba esta pasta para um repositório no GitHub.
2. Em https://vercel.com/new, clique em **Import** e escolha o repositório.
3. Framework preset: **Other** (ou "Static"). Build command: *(vazio)*. Output directory: `.` (ou deixe vazio).
4. Clique em **Deploy**. Cada `git push` gera um novo deploy automaticamente.

### Opção C — Via CLI
```bash
npm i -g vercel
vercel          # na pasta apps-showcase, siga o assistente
vercel --prod   # para produção
```

> O arquivo `vercel.json` incluído é opcional e apenas ativa `cleanUrls`.

## Como adicionar um novo app

Edite o arquivo `apps-data.js` e adicione um objeto na lista `APPS`:

```js
{
  id: "meu-app",
  name: "Meu App",
  tagline: "Uma frase curta de destaque",
  description: "Descrição completa do app.",
  version: "1.0",
  platform: "Android 8.0+",
  accent: "#5B5BF0",
  icon: "daily-usage",   // ou deixe vazio para o ícone genérico
  tags: ["Android", "Widget"],
  links: {
    github: "https://github.com/usuario/meu-app",
    download: "https://github.com/usuario/meu-app/releases"
  }
}
```

Os textos do site (nome, autor, GitHub, descrição) ficam em `CONFIG`, no mesmo arquivo.

## Identidade visual

A paleta segue as cores do app **Daily Usage**:

| Elemento | Tema claro | Tema escuro |
| --- | --- | --- |
| Fundo (`bg`) | `#F4F6FB` | `#0F1320` |
| Cartão (`card`) | `#FFFFFF` | `#1A2033` |
| Texto principal | `#141A2B` | `#F1F3FA` |
| Texto secundário | `#5F6780` | `#A3AAC2` |
| Destaque (`accent`) | `#5B5BF0` | `#8F8FFF` |

O tema claro/escuro é detectado automaticamente e também pode ser alternado pelo botão no cabeçalho (a preferência fica salva no `localStorage`).
