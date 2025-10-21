const mysql  = require('mysql2/promise');

async function connect() {

    try {    
        if(!global.connection){
            const connection = await mysql.createConnection( process.env.DB_SGBD +"://"+ process.env.DB_USER +":"+ process.env.DB_PASSWORD +"@"+ process.env.DB_URL +":"+ process.env.DB_PORT +"/"+ process.env.DB_NAME );
            global.connection = connection;
        }
        return global.connection;

    } catch(e) {
        throw new Error("Ocorreu um erro na tentativa de conexão ao banco:" + e);
    } 
}
    
module.exports = async function executeQuery(query, value) {

    const connection = await connect();

    try {
        const [rows] = await connection.query(query, value);
        return rows; 
    } catch(e) {
        throw new Error("Ocorreu um erro na execução da query:" + e);
    }
}
