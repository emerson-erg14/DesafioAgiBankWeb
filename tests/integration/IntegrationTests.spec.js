const { test, expect } = require('@playwright/test');

test.describe('Blog do Agi - Testes de Integração', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://blog.agibank.com.br/');
        await page.waitForLoadState('networkidle');
    });

    test('Deve testar fluxo completo de busca @integration', async ({ page }) => {
        // Navegar para página de busca
        await page.goto('https://blog.agibank.com.br/?s=emprestimo');
        await page.waitForLoadState('networkidle');

        // Verificar se a URL contém o termo de busca
        const currentUrl = page.url();
        expect(currentUrl).toContain('s=emprestimo');

        // Verificar se há resultados
        const articles = await page.locator('article').count();
        expect(articles).toBeGreaterThan(0);

        // Navegar para um artigo dos resultados
        const firstArticle = page.locator('article').first();
        await firstArticle.locator('a').first().click();
        await page.waitForLoadState('networkidle');

        // Verificar se navegou para o artigo
        const articleUrl = page.url();
        expect(articleUrl).toContain('blog.agibank.com.br');
    });

    test('Deve testar integração entre páginas @integration', async ({ page }) => {
        // Navegar para página inicial
        await page.goto('https://blog.agibank.com.br/');
        await page.waitForLoadState('networkidle');

        // Verificar se há artigos
        const articles = await page.locator('article').count();
        expect(articles).toBeGreaterThan(0);

        // Navegar para um artigo
        await page.goto('https://blog.agibank.com.br/boleto-nao-registrado/');
        await page.waitForLoadState('networkidle');

        // Verificar se há conteúdo
        const pageContent = await page.locator('body').textContent();
        expect(pageContent).toBeDefined();

        // Voltar para página inicial
        await page.goto('https://blog.agibank.com.br/');
        await page.waitForLoadState('networkidle');

        // Verificar se voltou corretamente
        const currentUrl = page.url();
        expect(currentUrl).toContain('blog.agibank.com.br');
    });
});
