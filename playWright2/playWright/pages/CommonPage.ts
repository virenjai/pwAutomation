import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage.ts";

export class CommonPage extends BasePage {


    readonly commonSaveButton: Locator;
    readonly commonCancelButton: Locator;
    readonly commonEditButton: Locator;
    readonly commonDeleteButton: Locator;
    readonly commonSearchButton: Locator;
    readonly commonSearchTextBox: Locator;


    constructor(page: Page) {
        super(page);
        this.commonSaveButton = page.locator("//a[text()='Leads']");
        this.commonCancelButton = page.locator("//a[@href='index.php?module=Leads&action=index']");
        this.commonEditButton = page.locator("//a[text()='Organizations']");
        this.commonDeleteButton = page.locator("");
        this.commonSearchButton=page.locator("");
        this.commonSearchTextBox=page.locator("");
    }


   async clickSaveButton(){
      await this.click(this.commonSaveButton);
   }
   async clickEditButton(){
      await this.click(this.commonSaveButton);
   }


}