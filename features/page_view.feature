Feature: Network Request Capture

  Scenario: Verify a request to a specific URL was made
    Given I open the application
    When I trigger an action that sends a network request
    Then I should see a request to "https://region1.google-analytics.com"
