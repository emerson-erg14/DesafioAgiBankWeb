
const BasePage = require('./base/BasePage');

class DashboardPage extends BasePage {

    $selector = this.$$selector.dashboardSelectors;
    
    constructor(page) {
        super(page);
    }

    async returnInfoBoard(){
        let infoBoard = await this.page.locator(this.$selector.INFOPAGE);
        return await infoBoard.innerText();
    }
}

module.exports = DashboardPage;



