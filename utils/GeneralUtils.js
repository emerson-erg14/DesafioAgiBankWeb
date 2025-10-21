/*
* leitura de arquivo
*/
module.exports = function readFile(path) {

    const fs = require('fs');

    try {
        return fs.readFileSync(path, 'utf-8');
    } catch (e) {
        throw new Error("Não foi possível ler o arquivo:" + e);
    }
}
