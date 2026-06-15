@shopping
Feature: E-Ticaret Ürün Satın Alma ve Giriş Testleri

  Background: Giriş sayfasına git
    Given Kullanici "https://www.saucedemo.com" urline gider

  @tc01 @smoke
  Scenario: TC01 Ürünü sepete ekleme ve siparişi tamamlama
    When Kullanici username alanina "standard_user" yazar
    And Kullanici password alanina "secret_sauce" yazar
    And Kullanici Login butonuna tiklar
    And Kullanici ilk urunun "Add to cart" butonuna tiklar
    And Kullanici sag ustteki sepet ikonuna tiklar
    And Kullanici "Checkout" butonuna tiklar
    And Kullanici "Tugce", "Gunduz" ve "34000" bilgilerini girerek devam eder
    And Kullanici "Finish" butonuna tiklar
    Then Kullanici "Thank you for your order!" mesajini dogrular

  @tc02 @positive @regression
  Scenario Outline: TC<number> <segment> kullanicisinin login oldugunun dogrulanmasi
    When Kullanici username alanina "<username>" yazar
    And Kullanici password alanina "<sifre>" yazar
    And Kullanici Login butonuna tiklar
    Then Kullanici basarili sekilde login oldugunu dogrular

    Examples: 
      | number | username                | sifre        | segment    |
      | 02     | standard_user           | secret_sauce | Regular    |
      | 03     | problem_user            | secret_sauce | Premium    |
      | 04     | performance_glitch_user | secret_sauce | Classic    |

  @tc05 @negative @regression
  Scenario Outline: TC<number> Gecersiz bilgiler ile login olunamadiginin dogrulanmasi (<hata_tipi>)
    When Kullanici username alanina "<username>" yazar
    And Kullanici password alanina "<sifre>" yazar
    And Kullanici Login butonuna tiklar
    Then Kullanici hata mesajinin "<beklenen_hata>" oldugunu dogrular

    Examples: 
      | number | username        | sifre        | beklenen_hata                                               | hata_tipi        |
      | 05     | locked_out_user | secret_sauce | Epic sadface: Sorry, this user has been locked out.         | Kilitli Kullanici|
      | 06     | invalid_user    | secret_sauce | Epic sadface: Username and password do not match any user   | Yanlis Username  |
      | 07     | standard_user   | wrong_sauce  | Epic sadface: Username and password do not match any user   | Yanlis Şifre     |