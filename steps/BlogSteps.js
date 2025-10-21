const BlogPage = require('../pages/BlogPage');
const ArticlePage = require('../pages/ArticlePage');

class BlogSteps {

    constructor(page) {
        this.page = page;
        this.blogPage = new BlogPage(page);
        this.articlePage = new ArticlePage(page);
    }

    async navigateToBlog() {
        await this.blogPage.navigate(process.env.BASE_URL || 'https://blogdoagi.com.br/');
    }

    async searchForContent(searchTerm) {
        await this.blogPage.searchForContent(searchTerm);
    }

    async openArticle(articleTitle) {
        await this.blogPage.clickOnArticle(articleTitle);
        await this.articlePage.waitForPageLoad();
    }

    async validateArticlePage() {
        const title = await this.articlePage.getArticleTitle();
        const content = await this.articlePage.getArticleContent();

        return {
            hasTitle: title && title.length > 0,
            hasContent: content && content.length > 0
        };
    }

    async navigateToMenu(menuItem) {
        await this.blogPage.navigateToMenu(menuItem);
    }

    async validateHomePage() {
        const isLogoVisible = await this.blogPage.isLogoVisible();
        const pageTitle = await this.blogPage.getPageTitle();
        const articleTitles = await this.blogPage.getArticleTitles();

        return {
            logoVisible: isLogoVisible,
            hasTitle: pageTitle && pageTitle.length > 0,
            hasArticles: articleTitles && articleTitles.length > 0
        };
    }

    async scrollToFooter() {
        await this.blogPage.scrollToFooter();
    }

    async validateFooter() {
        return await this.blogPage.isFooterVisible();
    }
}

module.exports = BlogSteps;
