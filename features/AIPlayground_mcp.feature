Feature: AI Testing Playground interactions

  @AIMovingTarget
  Scenario: User opens AI Testing Playground and clicks the moving target button
    Given User launches the website "https://webdriveruniversity.com/"
    When User clicks the link "AI Testing Playground"
    Then User should see the section "6. Moving Target"
    When User clicks the button "Catch me"
    Then User should verify the button is still available
