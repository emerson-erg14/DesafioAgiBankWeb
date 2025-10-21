module.exports = {
    allure: {
        resultsDir: './allure-results',
        reportDir: './allure-report',
        report: {
            title: 'Blog do Agi - Relatorio de Testes',
            description: 'Relatorio de automacao de testes para o Blog do Agi',
            environment: {
                'Site': 'https://blogdoagi.com.br/',
                'Navegador': 'Chrome',
                'Ambiente': 'Teste',
                'Versao': '1.0.0'
            }
        }
    }
};
