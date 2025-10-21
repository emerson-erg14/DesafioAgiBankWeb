const dotenv = require('dotenv');

module.exports = function globalSetup() {

    let path = "";

    if (!process.env.conf_env) {
        path = `environments/.env.test`;
    }else {
        path = `environments/.env.${process.env.conf_env}`;
    }

    dotenv.config({ path,  override: true });
}


