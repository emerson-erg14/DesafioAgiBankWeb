const blogSelectors = {
    LOGO: '.site-title a, .logo a, a[href="/"]',
    MENU_AGIBANK: 'a[href*="agibank"]',
    MENU_PRODUTOS: 'a[href*="produtos"]',
    MENU_SERVICOS: 'a[href*="servicos"]',
    SEARCH_BUTTON: '.search-submit, button[type="submit"]',
    SEARCH_INPUT: '#search-field, input[type="search"]',
    ARTICLE_TITLE: 'article h2, .entry-title, .post-title, h1, h2, h3',
    ARTICLE_LINK: 'article a, .entry-title a, .post-title a',
    READ_MORE_BUTTON: '.read-more, a:has-text("Ler mais")',
    PAGINATION: '.pagination, .nav-links',
    NEXT_PAGE: '.next, a:has-text("Próxima")',
    PREV_PAGE: '.prev, a:has-text("Anterior")',
    FOOTER: 'footer, .site-footer',
    COPYRIGHT: '.copyright, text=Copyright',
    EMAIL_INPUT: 'input[type="email"]',
    SUBMIT_BUTTON: 'button[type="submit"]',
}

module.exports = blogSelectors