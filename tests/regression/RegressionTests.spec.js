const { test, expect } = require('@playwright/test');

test.describe('Blog do Agi - Testes de Regressão', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://blog.agibank.com.br/');
        await page.waitForLoadState('networkidle');
    });

    test('Deve testar responsividade completa @regression', async ({ page }) => {
        // Testar diferentes viewports
        const viewports = [
            { width: 1920, height: 1080 },
            { width: 1366, height: 768 },
            { width: 1024, height: 768 },
            { width: 768, height: 1024 },
            { width: 375, height: 667 },
            { width: 320, height: 568 }
        ];

        for (const viewport of viewports) {
            await page.setViewportSize(viewport);
            await page.waitForLoadState('networkidle');

            // Verificar se há artigos
            const articles = await page.locator('article').count();
            expect(articles).toBeGreaterThan(0);
        }
    });

    test('Deve testar navegação em diferentes artigos @regression', async ({ page }) => {
        const articles = [
            'https://blog.agibank.com.br/boleto-nao-registrado/',
            'https://blog.agibank.com.br/auxilio-academia/',
            'https://blog.agibank.com.br/transtorno-bipolar-aposenta/'
        ];

        for (const articleUrl of articles) {
            await page.goto(articleUrl);
            await page.waitForLoadState('networkidle');

            // Verificar se há conteúdo na página
            const pageContent = await page.locator('body').textContent();
            expect(pageContent).toBeDefined();
            expect(pageContent.trim().length).toBeGreaterThan(0);
        }
    });
});
