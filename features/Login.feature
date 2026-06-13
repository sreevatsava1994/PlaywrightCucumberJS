Feature: Validate Login Functionality

@CheckoutProducts
Scenario: Verify User is successfully logged in with the correct credentials
    Given User launches 'https://rahulshettyacademy.com/loginpagePractise/' and verify the title is 'LoginPage Practise | Rahul Shetty Academy'
    When User enters valid username and password as 'rahulshettyacademy' and 'Learning@830$3mK2'
    When User selects 'User' radio button
    When User selects 'Teacher' dropdown
    When User checks terms and conditions checkbox
    When User clicks on the 'Sign In' button
    Then User should be redirected to the Dashboard page
    Then User sees all the products on the screen
    Then User selects Add to cart for 'Nokia Edge' device
    Then User clicks checkout button
    Then User verifies 'Nokia Edge' is displayed in Checkout page
    Then User clicks 'Checkout' button