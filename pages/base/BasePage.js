const selectors = require('../selectors/Selectors');

class BasePage {

    $$selector = selectors;

    constructor(page) {
        this.page = page;
    }

    async navigate(url) {
        await this.page.goto(url);
    }

    async switchToTab(context, element) {

        const [newPage] = await Promise.all([ context.waitForEvent('page'), this.page.locator(element).click() ])
        return await newPage.waitForLoadState('domcontentloaded');
    }

    async waitForModalLoading(element, time) {
        if(await this.page.locator(element).isVisible()) {
            await this.page.waitForSelector(element, { state: 'detached', timeout: time });
        }
    }

    async waitForElementByExtraTime(element, time){
        const elementPresent = await this.page.waitForSelector(element, { timeout: time });
        if (!elementPresent) {
            await this.page.waitForTimeout(time);
        }
    }

}

module.exports = BasePage;
