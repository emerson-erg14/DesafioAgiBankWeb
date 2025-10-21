const blogSelectors = {

    // Elementos do cabeçalho
    LOGO: 'a[href="/"]',
    MENU_AGIBANK: 'a[href*="agibank"]',
    MENU_PRODUTOS: 'a[href*="produtos"]',
    MENU_SERVICOS: 'a[href*="servicos"]',
    SEARCH_BUTTON: 'button[type="submit"]',
    SEARCH_INPUT: 'input[type="search"]',

    // Elementos dos artigos
    ARTICLE_TITLE: 'h1, h2, h3',
    ARTICLE_LINK: 'a[href*="/"]',
    READ_MORE_BUTTON: 'a:has-text("Ler mais")',

    // Elementos de navegação
    PAGINATION: '.pagination',
    NEXT_PAGE: 'a:has-text("Próxima")',
    PREV_PAGE: 'a:has-text("Anterior")',

    // Elementos do rodapé
    FOOTER: 'footer',
    COPYRIGHT: 'text=Copyright',

    // Elementos de formulário (se houver)
    EMAIL_INPUT: 'input[type="email"]',
    SUBMIT_BUTTON: 'button[type="submit"]',
}

module.exports = blogSelectors