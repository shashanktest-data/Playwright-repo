import {test,expect} from "@playwright/test";
import { LoginPage}  from "../Pages/LoginPage.js";
import {HomePage} from "../Pages/HomePage.js";
import {CartPage} from "../Pages/CartPage.js"


test("test",async({page})=>{

const lp=new LoginPage(page);
await lp.gotoLoginPage();
await lp.login("shashanksc50@gmail.com","testing");

const hp=new HomePage(page);
await hp.addproducttocart("Samsung galaxy s6")

await hp.gotocart();
await page.waitForTimeout(3000)
await expect(page.locator(".col-lg-8 h2")).toHaveText("Products")

const cp=new CartPage(page);
const status=await cp.selectproductfromlist("Samsung galaxy s6")
expect(status).toBe(true)
await cp.clicktologout();
await expect(page.locator("#login2")).toHaveText("Log in")



})