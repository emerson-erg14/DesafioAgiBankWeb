const BasePage = require('./base/BasePage');

class LoginPage extends BasePage {

    $selector = this.$$selector.loginSelectors;
    
    constructor(page) {
        super(page);
    }

    async fillEmail(email) {
        await this.page.fill(this.$selector.EMAIL, email);
    }

    async fillPassword(password) {
        await this.page.fill(this.$selector.PASSWORD, password);
    }

    async clickOnLogin() {
        await this.page.click(this.$selector.BTNLOGIN);
    }
}

module.exports = LoginPage;
