/**
 * Função para realizar scroll gradual e humanizado até o final da página
 * @param page - Instância do Playwright Page
 * @param distance - Distância em pixels por passo (default = 200)
 * @param delay - Tempo de espera entre os passos em ms (default = 150)
 */
export async function scrollHumanizado(page, distance = 200, delay = 150) {
  const totalHeight = await page.evaluate(() => document.body.scrollHeight);

  let currentScroll = 0;
  while (currentScroll < totalHeight) {
    await page.mouse.wheel(0, distance);
    currentScroll += distance;
    await page.waitForTimeout(delay);
  }
}

