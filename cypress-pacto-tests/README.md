# Automação com Cypress

Este projeto contém a automação utilizando **Cypress**, desenvolvida para o desafio técnico da **Pacto Soluções**.

## Cenários Automatizados

1. **Busca "Pacto Soluções" no Yahoo**
   - Acessa a página de busca do Yahoo.
   - Busca pelo termo **"Pacto Soluções"**.
   - Valida os primeiros resultados.

2. **Validar data de atualização dos Termos de Segurança no site UOL**
   - Acessa o site do **UOL**.
   - Navega até a página de **Normas de Segurança e Privacidade**.
   - Valida a data da última atualização.

---

## Status dos Requisitos

⚠️ **Nem todos os requisitos foram atendidos.**

| Cenário | Requisito | Status |
|----------|-----------|--------|
| Yahoo | Buscar e validar resultados | ✅ Atendido |
| UOL | Scroll automático até o rodapé | ❌ Não implementado corretamente |
| UOL | Captura dinâmica da data de atualização | ✅ Atendido |

---

## Executando os Testes

### 1. Instalar dependências
```bash
npm install
```

### 2. Rodar Cypress em modo interativo
```bash
npx cypress open
```

### 3. Executar em modo headless
```bash
npx cypress run
```

---

## Relatórios
Os relatórios são gerados automaticamente na pasta:
```
cypress/reports
```

Para visualizar em HTML:
```bash
npx cypress run --reporter mochawesome
```

---

## Observação Importante
Apesar de parte do fluxo estar implementado, alguns **detalhes técnicos ficaram pendentes**, principalmente relacionados ao scroll na página da UOL.
