Feature: Validate Error message on login functionality

@ErrorValidations
Scenario: Validate error messages on login screen
    Given User launches 'https://rahulshettyacademy.com/loginpagePractise/' and verify the title is 'LoginPage Practise | Rahul Shetty Academy'
    When User enters valid username and password as 'rahulshettyacademy' and 'Learning'
    When User clicks on the 'Sign In' button
    Then User verifies the error message displayed as 'Incorrect username/password.'

@ErrorValidations1
Scenario Outline: Validate error messages on login screen
    Given User launches 'https://rahulshettyacademy.com/loginpagePractise/' and verify the title is 'LoginPage Practise | Rahul Shetty Academy'
    When User enters valid username and password as '<username>' and '<password>'
    When User clicks on the 'Sign In' button
    Then User verifies the error message displayed as 'Incorrect username/password.'

    Examples:
    | username | password |
    | sree  | Value2  |
    | sree1 |   Value3  |

@ErrorValidations2
Scenario Outline: Validate error messages on login screen
    Given User launches 'https://rahulshettyacademy.com/loginpagePractise/' and verify the title is 'LoginPage Practise | Rahul Shetty Academy'
    When User enters valid username and password as '<username>' and '<password>'
    When User clicks on the 'Sign In' button
    Then User verifies the error message displayed as 'Incorrect username/password.'

    Examples:
    | username | password |
    | sree2  | Value2  |
    | sree3 |   Value3  |

