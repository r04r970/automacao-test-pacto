// playwright-pacto-tests/playwright.config.ts

import { defineConfig } from '@playwright/test';

export default defineConfig({
  reporter: [
    ['list'], // mostra no terminal
    ['html', { open: 'never', outputFolder: 'reports/playwright' }], 
    ['json', { outputFile: 'reports/playwright/report.json' }] // JSON 
  ],
  use: {
    headless: true,
    video: 'on', // grava vídeo de todos os testes
    screenshot: 'only-on-failure', // útil para debug
    trace: 'retain-on-failure' // Salva rastreio se falhar
  },
  outputDir: 'test-results/', // pasta onde ficam vídeos, screenshots e traces
});
