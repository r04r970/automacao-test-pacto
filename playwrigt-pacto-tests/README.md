# Automação com Playwright

Este projeto contém a automação utilizando **Playwright**, que atende **100% dos requisitos** definidos para o desafio técnico da **Pacto Soluções**.

## Cenários Automatizados

1. **Busca "Pacto Soluções" no Yahoo**
   - Acessa a página de busca do Yahoo.
   - Busca pelo termo **"Pacto Soluções"**.
   - Valida os primeiros resultados retornados.

2. **Validar data de atualização dos Termos de Segurança no site UOL**
   - Acessa o site do **UOL**.
   - Aceita cookies (se necessário).
   - Navega até a página de **Normas de Segurança e Privacidade**.
   - Faz **scroll automático** até a seção de data.
   - Captura e valida a **data de última atualização**.

---

## Requisitos Atendidos
✅ **Todos os requisitos foram atendidos.**

| Cenário | Requisito | Status |
|----------|-----------|--------|
| Yahoo | Buscar e validar resultados | ✅ Atendido |
| UOL | Scroll automático até o rodapé | ✅ Atendido |
| UOL | Captura dinâmica da data de atualização | ✅ Atendido |

---

## Executando os Testes

### 1. Instalar dependências
```bash
npm install
```

### 2. Rodar os testes
```bash
npx playwright test
```

### 3. Gerar relatório interativo
```bash
npx playwright show-report
```

---

## Relatórios
Os relatórios são gerados na pasta:
```
playwright-report
```

Para abrir no navegador:
```bash
npx playwright show-report
```

---

## Observação Final
Este projeto foi desenvolvido com foco em **boas práticas**, cobrindo os dois cenários propostos de ponta a ponta, utilizando a robustez do **Playwright** para lidar com elementos dinâmicos, scroll automático e validações.
