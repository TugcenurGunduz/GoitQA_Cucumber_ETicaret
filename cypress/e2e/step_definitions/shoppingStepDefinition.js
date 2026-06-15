import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import ShoppingPage from '../../pages/ShoppingPage';

Given("Kullanici {string} urline gider", (url) => {
    cy.visit(url);
});

When("Kullanici username alanina {string} yazar", (username) => {
    ShoppingPage.usernameGonder(username);
});

When("Kullanici password alanina {string} yazar", (password) => {
    ShoppingPage.passwordGonder(password);
});

When("Kullanici Login butonuna tiklar", () => {
    ShoppingPage.clickLogin();
});

When("Kullanici ilk urunun {string} butonuna tiklar", (butonYazisi) => {
    ShoppingPage.ilkUrünüSepeteEkle();
});

When("Kullanici sag ustteki sepet ikonuna tiklar", () => {
    ShoppingPage.sepeteGit();
});

When("Kullanici {string} butonuna tiklar", (butonIsmi) => {
    if (butonIsmi === "Checkout") {
        ShoppingPage.checkoutYap();
    } else if (butonIsmi === "Finish") {
        ShoppingPage.siparisBitir();
    }
});

When("Kullanici {string}, {string} ve {string} bilgilerini girerek devam eder", (isim, soyisim, postaKodu) => {
    ShoppingPage.bilgileriDoldur(isim, soyisim, postaKodu);
});

Then("Kullanici {string} mesajini dogrular", (mesaj) => {
    ShoppingPage.mesajDogrula(mesaj);
});

Then("Kullanici basarili sekilde login oldugunu dogrular", () => {
    ShoppingPage.loginDogrula();
});

Then("Kullanici hata mesajinin {string} oldugunu dogrular", (beklenenHata) => {
    ShoppingPage.hataMesajiDogrula(beklenenHata);
});