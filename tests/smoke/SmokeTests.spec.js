const { test, expect } = require('@playwright/test');

test.describe('Blog do Agi - Testes de Smoke', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://blog.agibank.com.br/');
        await page.waitForLoadState('networkidle');
    });

    test('Deve carregar a página inicial @smoke', async ({ page }) => {
        // Verificar título da página
        const title = await page.title();
        expect(title).toContain('Agi Blog');

        // Verificar se há artigos na página
        const articles = await page.locator('article').count();
        expect(articles).toBeGreaterThan(0);
    });

    test('Deve verificar elementos essenciais @smoke', async ({ page }) => {
        // Verificar se o footer está presente
        const footer = await page.locator('footer').isVisible();
        expect(footer).toBeTruthy();

        // Verificar se há conteúdo na página
        const pageContent = await page.locator('body').textContent();
        expect(pageContent).toBeDefined();
        expect(pageContent.trim().length).toBeGreaterThan(0);
    });
});
