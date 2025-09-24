import { Given, When, Then } from '@wdio/cucumber-framework';
// import { expect } from '@wdio/globals';

let capturedRequests = [];

Given('I open the application', async () => {
    // Enable network tracking
    await browser.cdp('Network', 'enable');

    // Clear previous requests
    capturedRequests = [];

    // Listen to outgoing requests
    browser.on('Network.requestWillBeSent', (params) => {
        capturedRequests.push(params.request.url);
        console.log(`Captured: ${params.request.url}`);
    });

    // Open the site under test
    await browser.url('https://www.buzzbingo.com'); // Replace with your URL
});

When('I trigger an action that sends a network request', async () => {
    // Optional: trigger a button or any interaction
    // const button = await $('#trigger-button');
    // await button.click();

    // Wait for async requests to complete
    await browser.pause(3000);
});

Then('I should see a request to {string}', async (expectedUrl) => {
    const found = capturedRequests.find(url => url.includes(expectedUrl));
    console.log(capturedRequests);
    expect(found, `No network request made to ${expectedUrl}`).toBeDefined();
});
