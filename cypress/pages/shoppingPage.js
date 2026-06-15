class ShoppingPage {
    usernameInput = '#user-name';
    passwordInput = '#password';
    loginButton = '#login-button';
    firstProductAddToCart = '[data-test="add-to-cart-sauce-labs-backpack"]';
    cartIcon = '.shopping_cart_link';
    checkoutButton = '#checkout';
    firstNameInput = '#first-name';
    lastNameInput = '#last-name';
    postalCodeInput = '#postal-code';
    continueButton = '#continue';
    finishButton = '#finish';
    successMessage = '.complete-header';
    loginErrorMessage = '[data-test="error"]';
    productsTitle = '.title';

    // Metotlar
    usernameGonder(username) {
        cy.get(this.usernameInput).type(username);
    }

    passwordGonder(password) {
        cy.get(this.passwordInput).type(password);
    }

    clickLogin() {
        cy.get(this.loginButton).click();
    }

    ilkUrünüSepeteEkle() {
        cy.get(this.firstProductAddToCart).click();
    }

    sepeteGit() {
        cy.get(this.cartIcon).click();
    }

    checkoutYap() {
        cy.get(this.checkoutButton).click();
    }

    bilgileriDoldur(firstName, lastName, zipCode) {
        cy.get(this.firstNameInput).type(firstName);
        cy.get(this.lastNameInput).type(lastName);
        cy.get(this.postalCodeInput).type(zipCode);
        cy.get(this.continueButton).click();
    }

    siparisBitir() {
        cy.get(this.finishButton).click();
    }

    mesajDogrula(beklenenMesaj) {
        cy.get(this.successMessage).should('have.text', beklenenMesaj);
    }

    // TC02 - pozitif
    loginDogrula() {
        cy.url().should('include', '/inventory.html');
        cy.get(this.productsTitle).should('be.visible').and('have.text', 'Products');
    }

    // TC05 - negatif
    hataMesajiDogrula(hataMetni) {
        cy.get(this.loginErrorMessage)
          .should('be.visible')
          .and('contain.text', hataMetni);
    }
}

export default new ShoppingPage();