const BasePage = require('./base/BasePage');

class BlogPage extends BasePage {

    $selector = this.$$selector.blogSelectors;

    constructor(page) {
        super(page);
    }

    async navigateToHome() {
        await this.page.click(this.$selector.LOGO);
    }

    async searchForContent(searchTerm) {
        // Tentar clicar no botão de busca primeiro para abrir o campo
        try {
            await this.page.click('.search-toggle, .search-icon, [class*="search"]');
            await this.page.waitForTimeout(1000);
        } catch (e) {
            // Se não encontrar botão de busca, continuar
        }

        // Tentar preencher o campo de busca
        try {
            await this.page.fill(this.$selector.SEARCH_INPUT, searchTerm);
            await this.page.press(this.$selector.SEARCH_INPUT, 'Enter');
        } catch (e) {
            // Se não conseguir preencher, navegar para URL de busca
            await this.page.goto(`https://blog.agibank.com.br/?s=${encodeURIComponent(searchTerm)}`);
        }
    }

    async clickOnArticle(articleTitle) {
        // Limpar o título para remover quebras de linha
        const cleanTitle = articleTitle.trim().replace(/\n/g, ' ').replace(/\s+/g, ' ');

        // Tentar diferentes seletores
        try {
            await this.page.click(`article h2:has-text("${cleanTitle}")`);
        } catch (e) {
            try {
                await this.page.click(`article a:has-text("${cleanTitle}")`);
            } catch (e2) {
                await this.page.click(`text=${cleanTitle}`);
            }
        }
    }

    async clickReadMore(articleTitle) {
        const article = this.page.locator(`text=${articleTitle}`).locator('..');
        await article.locator(this.$selector.READ_MORE_BUTTON).click();
    }

    async navigateToMenu(menuItem) {
        await this.page.click(`text=${menuItem}`);
    }

    async getPageTitle() {
        return await this.page.title();
    }

    async isLogoVisible() {
        return await this.page.isVisible(this.$selector.LOGO);
    }

    async getArticleTitles() {
        const titles = await this.page.locator('article h2').allTextContents();
        return titles.filter(title => title && title.trim().length > 0);
    }

    async scrollToFooter() {
        await this.page.locator(this.$selector.FOOTER).scrollIntoViewIfNeeded();
    }

    async isFooterVisible() {
        return await this.page.isVisible(this.$selector.FOOTER);
    }
}

module.exports = BlogPage;
