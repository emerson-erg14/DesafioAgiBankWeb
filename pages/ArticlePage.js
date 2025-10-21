const BasePage = require('./base/BasePage');

class ArticlePage extends BasePage {

    $selector = this.$$selector.blogPageSelectors;

    constructor(page) {
        super(page);
    }

    async getArticleTitle() {
        const title = await this.page.locator(this.$selector.PAGE_TITLE).first();
        return await title.innerText();
    }

    async getArticleContent() {
        const content = await this.page.locator(this.$selector.CONTENT_AREA).first();
        return await content.innerText();
    }

    async getAuthorInfo() {
        const author = await this.page.locator(this.$selector.AUTHOR_INFO).first();
        return await author.innerText();
    }

    async getPublishDate() {
        const date = await this.page.locator(this.$selector.PUBLISH_DATE).first();
        return await date.innerText();
    }

    async getTags() {
        const tags = await this.page.locator(this.$selector.TAGS).allTextContents();
        return tags;
    }

    async shareArticle() {
        await this.page.click(this.$selector.SHARE_BUTTONS);
    }

    async scrollToComments() {
        await this.page.locator(this.$selector.COMMENTS_SECTION).scrollIntoViewIfNeeded();
    }

    async isCommentsSectionVisible() {
        return await this.page.isVisible(this.$selector.COMMENTS_SECTION);
    }

    async subscribeToNewsletter(email) {
        await this.page.fill(this.$selector.SUBSCRIBE_FORM + ' input[type="email"]', email);
        await this.page.click(this.$selector.SUBSCRIBE_FORM + ' button[type="submit"]');
    }

    async isSuccessMessageVisible() {
        return await this.page.isVisible(this.$selector.SUCCESS_MESSAGE);
    }

    async isErrorMessageVisible() {
        return await this.page.isVisible(this.$selector.ERROR_MESSAGE);
    }

    async waitForPageLoad() {
        await this.page.waitForLoadState('networkidle');
    }
}

module.exports = ArticlePage;
