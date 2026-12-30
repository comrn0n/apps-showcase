/* ==========================================================================
   Apps Showcase — dados e configuração
   Edite este arquivo para adicionar/remover apps e ajustar os textos do site.
   ========================================================================== */

window.APPS_SHOWCASE = {
  CONFIG: {
    // Nome que aparece no cabeçalho e no <title>
    siteName: "Apps",

    // Seu nome/apelido (rodapé)
    author: "comrn0n",

    // Texto curto ao lado do nome (cabeçalho)
    tagline: "Portfólio de aplicativos",

    // Frase de destaque na seção hero
    description: "Um lugar para conhecer e baixar os aplicativos que eu desenvolvo.",

    // Link do seu GitHub (cabeçalho e rodapé)
    github: "https://github.com/comrn0n"
  },

  APPS: [
    {
      id: "daily-usage",
      name: "Daily Usage",
      tagline: "Widget Android de tempo de tela em tempo real",
      description:
        "Acompanhe o tempo de tela ligado, os desbloqueios, os períodos do dia e a evolução semanal e mensal — com limite diário configurável, três tamanhos de widget e atualização em tempo real. Todos os dados são processados e salvos localmente no aparelho.",
      version: "4.3",
      platform: "Android 8.0+",
      accent: "#5B5BF0",      // cor de destaque do card (tema claro do app)
      icon: "daily-usage",    // qual ícone renderizar (veja renderIcon no main.js)
      tags: ["Android", "Widget", "Tempo de tela", "Limite diário"],
      links: {
        github: "https://github.com/comrn0n/DailyUsage",
        download: "https://github.com/comrn0n/DailyUsage/releases"
      }
    }
  ]
};
