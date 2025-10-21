const LoginPage = require('../pages/LoginPage');

class LoginSteps {

    constructor(page) {

         this.loginPage = new LoginPage(page);
    }

    async doLogin(email, password) {

        await this.loginPage.fillEmail(email);
        await this.loginPage.fillPassword(password);
        await this.loginPage.clickOnLogin();
    }

}

module.exports = LoginSteps;
