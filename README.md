# Automação de Testes - Pacto Soluções

Este repositório contém dois projetos de automação desenvolvidos como parte de um desafio técnico da **Pacto Soluções**.  
O objetivo é automatizar dois cenários distintos utilizando **Cypress** e **Playwright**.

## Estrutura do Projeto
```
.
├── cypress-tests/      # Automação utilizando Cypress
│   ├── cypress/
│   │   ├── e2e/
│   │   └── support/
│   └── package.json
│
├── playwright-tests/   # Automação utilizando Playwright
│   ├── tests/
│   └── package.json
│
└── README.md           # Este arquivo
```

## Descrição dos Cenários

1. **Cenário 1: Buscar "Pacto Soluções" no Yahoo**
   - Acessar o site do Yahoo.
   - Buscar pelo termo **"Pacto Soluções"**.
   - Validar os primeiros resultados.

2. **Cenário 2: Validar data de atualização dos Termos de Segurança no site UOL**
   - Acessar o site do **UOL**.
   - Validar a página de **Termos de Segurança e Privacidade**.
   - Capturar a data de última atualização e exibir no console/relatório.

---

## Requisitos Atendidos
| Framework   | Status |
|-------------|--------|
| **Cypress** | ⚠️ Parcial - alguns requisitos não foram atendidos |
| **Playwright** | ✅ Completo - todos os requisitos foram atendidos |

---

## Executando os Testes

### 1. Clonar o repositório
```bash
git clone https://github.com/r04r970/automacao-test-pacto.git
cd automacao-test-pacto
```

### 2. Acessar a pasta do projeto desejado
- Para Cypress:
  ```bash
  cd cypress-tests
  ```
- Para Playwright:
  ```bash
  cd playwright-tests
  ```

### 3. Instalar as dependências
```bash
npm install
```

### 4. Executar os testes
- Cypress:
  ```bash
  npx cypress open
  ```
- Playwright:
  ```bash
  npx playwright test
  ```

---

## Relatórios
Cada projeto possui seu próprio relatório:
- Cypress: relatórios gerados na pasta `cypress/reports`.
- Playwright: relatórios interativos na pasta `playwright-report`.

---

## Observação
> Apenas os testes feitos em **Playwright** atenderam **todos os requisitos** do desafio técnico.
