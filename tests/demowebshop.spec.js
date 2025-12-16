import {test,expect} from "@playwright/test"
import {LoginDemoPage} from "../Pages/LoginDemoPage.js"
import {CartDemoPage} from "../Pages/CartDemoPage.js"

test("complete flow",async({page})=>{

    const ldp=new LoginDemoPage(page);
    await ldp.gotourl();
    await page.waitForSelector("#Email")
    const logindone=await ldp.logintoDemo("testjoy@gmail.com","testjoy123");
    await expect(page.locator("//a[text()='testjoy@gmail.com']")).toHaveText("testjoy@gmail.com")
    //await page.waitForTimeout(5000)

    //expect(logindone).toBe(true)

    const cdp=new CartDemoPage(page);
    await cdp.selectProduct("14.1-inch Laptop");
    await expect(page.locator(".product-name h1")).toHaveText("14.1-inch Laptop");
    await cdp.clickonaddtocart();
    await expect(page.locator(".content")).toContainText("The product has been added to your")
    await cdp.clickonshoppingcart();
    await expect(page).toHaveTitle("Demo Web Shop. Shopping Cart")
    await cdp.selectcountry("Albania")
    await page.waitForTimeout(3000)
   // expect(selectedoption).toBeTruthy();
    await cdp.term();
    await expect(page.locator("#termsofservice")).toBeChecked()
    await cdp.checkout();
    await expect(page).toHaveTitle("Demo Web Shop. Checkout")
    await page.waitForSelector(".ico-logout")
    await cdp.clickonlogoutlink();
    await expect(page).toHaveTitle("Demo Web Shop")



})