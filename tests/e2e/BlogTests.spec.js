const { test, expect } = require('@playwright/test');

test.describe('Blog do Agi - Testes Funcionais', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://blog.agibank.com.br/');
        await page.waitForLoadState('networkidle');
    });

    test('Deve carregar a página inicial @homePage', async ({ page }) => {
        // Verificar título da página
        const title = await page.title();
        expect(title).toContain('Agi Blog');

        // Verificar se há artigos na página
        const articles = await page.locator('article').count();
        expect(articles).toBeGreaterThan(0);

        // Verificar se o footer está presente
        const footer = await page.locator('footer').isVisible();
        expect(footer).toBeTruthy();
    });

    test('Deve realizar busca @searchAndNavigation', async ({ page }) => {
        // Navegar diretamente para URL de busca
        await page.goto('https://blog.agibank.com.br/?s=emprestimo');
        await page.waitForLoadState('networkidle');

        // Verificar se a URL contém o termo de busca
        const currentUrl = page.url();
        expect(currentUrl).toContain('s=emprestimo');

        // Verificar se há resultados
        const articles = await page.locator('article').count();
        expect(articles).toBeGreaterThan(0);
    });

    test('Deve testar responsividade @responsiveness', async ({ page }) => {
        // Testar diferentes viewports
        const viewports = [
            { width: 1920, height: 1080 },
            { width: 768, height: 1024 },
            { width: 375, height: 667 }
        ];

        for (const viewport of viewports) {
            await page.setViewportSize(viewport);
            await page.waitForLoadState('networkidle');

            // Verificar se há artigos
            const articles = await page.locator('article').count();
            expect(articles).toBeGreaterThan(0);
        }
    });

    test('Deve navegar para um artigo específico @articleContent', async ({ page }) => {
        // Navegar diretamente para um artigo conhecido
        await page.goto('https://blog.agibank.com.br/boleto-nao-registrado/');
        await page.waitForLoadState('networkidle');

        // Verificar se navegou para o artigo
        const currentUrl = page.url();
        expect(currentUrl).toContain('blog.agibank.com.br');

        // Verificar se há conteúdo na página
        const pageContent = await page.locator('body').textContent();
        expect(pageContent).toBeDefined();
        expect(pageContent.trim().length).toBeGreaterThan(0);
    });
});
