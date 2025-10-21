const executeQuery = require("../utils/DBUtils.js");
const readFile = require("../utils/GeneralUtils.js");
const path = require('path');
const queriesPath = path.join(__dirname,'../queries/usuarios/');

async function getUsers() {

    const query = readFile(queriesPath+"getUsers.sql");
    return await executeQuery(query);  
}

async function getUserName(email) {

    const values = [email];
    const query = readFile(queriesPath+"getUserName.sql");
    return await executeQuery(query, values);  
}

async function insertUser(dadosUsario) {

    const values = [
        dadosUsario.username, 
        dadosUsario.realname, 
        dadosUsario.email, 
        dadosUsario.password, 
        dadosUsario.enabled,
        dadosUsario.access_level,
        dadosUsario.cookie_string
    ];
    const query = readFile(queriesPath+"insertUser.sql");
    return await executeQuery(query, values);  
}

module.exports = { 
    getUsers,
    getUserName,
    insertUser
}