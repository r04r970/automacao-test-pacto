import { test, expect } from '@playwright/test';
import { scrollHumanizado } from '../utils/lib';  // Função de scroll humanizado

test.describe('Testes de busca e UOL', () => {

  test('Busca Pacto Soluções no Yahoo', async ({ page }) => {
    test.setTimeout(60000); // Aumenta o timeout para 60 segundos por causa do scroll humanizado

    await page.goto('https://br.search.yahoo.com/', { waitUntil: 'load' });

    // Preenche o campo de busca
    await page.fill('input[name="p"]', 'Pacto Soluções');
    await page.press('input[name="p"]', 'Enter');

    const frame = await page.frameLocator('#guce-inline-consent-iframe');
    await frame.getByRole('button', { name: "Click 'OK' to agree" }).click(); //aceita os cookies

   // Espera o link de resultado carregar e ser visível
    const link = page.getByRole('link', { name: 'Sobre a Pacto Soluções -' });
    await link.waitFor({ state: 'visible' });

    // Clica e aguarda a nova aba abrir corretamente
    const [page2] = await Promise.all([
      page.waitForEvent('popup'),
      link.click()
    ]);

    // Aguarda a nova aba carregar antes de interagir
    await page2.waitForLoadState('domcontentloaded');
      
    await scrollHumanizado(page2, 200, 150); // Ajuste os valores conforme necessário

    // Valida que a nova aba abriu corretamente
    await expect(page2).toHaveURL(/pacto/);
  });

  test('Verificar última atualização dos termos de segurança do UOL', async ({ page }) => {
    test.setTimeout(60000); // Aumenta o timeout para 60 segundos por causa do scroll humanizado
    
    await page.goto('https://www.uol.com.br', { waitUntil: 'load' });

    await page.getByRole('button', { name: 'OK' }).click();
      
    await scrollHumanizado(page, 200, 150); // Ajuste os valores conforme necessário

    // Clica no link "Segurança e privacidade" no rodapé
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
      page.getByTitle('Segurança e privacidade').click(),
    ]);

    await scrollHumanizado(page, 200, 150); // Ajuste os valores conforme necessário
    

    const ultimaAtualizacao = await page.locator('p:has-text("Atualização:")').textContent();
      console.log('Última atualização:', ultimaAtualizacao);
  });

});
