const { defineConfig } = require('@playwright/test');
const { createAzurePlaywrightConfig, ServiceOS } = require('@azure/playwright');
const { DefaultAzureCredential } = require('@azure/identity');
const config = require('./playwright.config');

/* Learn more about service configuration at https://aka.ms/pww/docs/config */
export default defineConfig(
  config,
  createAzurePlaywrightConfig(config, {
    exposeNetwork: '<loopback>',
    connectTimeout: 3 * 60 * 1000, // 3 minutes
    os: ServiceOS.LINUX,
    credential: new DefaultAzureCredential(),
  }),
  {
    /*
    Enable Playwright Workspaces Reporter:
    Uncomment the reporter section below to upload test results and reports to Playwright Workspaces.

    Note: The HTML reporter must be included before Playwright Workspaces Reporter.
    This configuration will replace any existing reporter settings from your base config.
    If you're already using other reporters, add them to this array.
    */
    reporter: [
      ["html", { open: "never" }],
      ["@azure/playwright/reporter"],
    ],

  }
);

/* Steps to follow:
  Link to check steps:https://portal.azure.com/#@sreevatsavajandhyalagmail.onmicrosoft.com/resource/subscriptions/0efacf7b-5b37-42ff-8cbd-78784ca602f2/resourceGroups/playwright-rg/providers/Microsoft.LoadTestService/playwrightWorkspaces/playwrightJS/GettingStartedBlade
  1. npm init @azure/playwright@latest
  2. Install Azure CLI if not present and then run command "az login"
  3. $env:PLAYWRIGHT_SERVICE_URL="wss://eastasia.api.playwright.microsoft.com/playwrightworkspaces/c71d38ac-5bed-4f7f-82ad-415b22524a20/browsers"
  4. az role assignment create --assignee "42d0e259-1281-4171-8a01-70ca53ede151" --role "Storage Blob Data Contributor" --scope "$(az storage account show --name pwstrgplaywrightrgb952 --resource-group playwright-rg --query id -o tsv)"
*/ 