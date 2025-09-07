
describe('Desafio Pacto Soluções - Cypress', () => {

  it('Busca "Pacto Soluções" no Yahoo e valida os resultados', () => {
    cy.visit('https://br.search.yahoo.com/');

    // Digitar termo e enviar
    cy.get('input[name="p"]').type('Pacto Soluções{enter}');

    // remove o iframe do DOM diretamente 'permissão cookies'
    cy.get('iframe[src*="guce.yahoo.com"]').then(($iframe) => {
      if ($iframe.length) {
        $iframe.remove(); 
        cy.log('Iframe removido com sucesso.');
      }
    });

    // Validar que o termo permanece no campo
    cy.get('input[name="p"]').should('have.value', 'Pacto Soluções');

    // Validar que pelo menos um resultado contém "Pacto"
    cy.contains(/pacto/i).should('be.visible');

    // Screenshot para evidência
    cy.screenshot('atividade1-yahoo');
  });

  it('Valida a data de atualização dos termos de segurança da UOL', () => {

    cy.visit('https://www.uol.com.br/');

    // Rola até o final da página
    cy.humanScrollToBottom();

    cy.contains('Segurança e privacidade')
      .should('have.attr', 'href', 'https://sobreuol.noticias.uol.com.br/normas-de-seguranca-e-privacidade.html').click();


    cy.origin('https://sobreuol.noticias.uol.com.br', () => {
      cy.visit('/normas-de-seguranca-e-privacidade.html');
    });

    // Agora você pode rolar na nova página
    cy.scrollTo('bottom');


    cy.log('Rolou até o final da página');
    cy.pause(); // Espera para garantir que a página carregue

    // Procurar data diretamente na página
    cy.get('body').then(($body) => {
      const textoPagina = $body.text();

      const regexData = /\b(\d{1,2}\/\d{1,2}\/\d{4}|\d{1,2}\s+de\s+[a-zç]+\s+de\s+\d{4})\b/i;
      const encontrou = regexData.exec(textoPagina);

      if (encontrou) {
        cy.log('Data encontrada na página:', encontrou[0]);
        expect(encontrou[0]).to.not.be.empty;
      } else {
        cy.log('Data não encontrada na página, validando via header...');

        // Fallback usando o header "Last-Modified"
        cy.request('GET', 'https://sobreuol.noticias.uol.com.br/normas-de-seguranca-e-privacidade')
          .its('headers')
          .then((headers) => {
            const lastModified = headers['last-modified'];
            cy.log('Last-Modified Header:', lastModified);
            expect(lastModified).to.exist;

            const data = new Date(lastModified);
            expect(data.toString()).to.not.equal('Invalid Date');
          });
      }
    });

    // Screenshot para evidência
    cy.screenshot('atividade2-uol');
  });

});


