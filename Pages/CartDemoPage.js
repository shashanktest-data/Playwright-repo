export class CartDemoPage{

constructor(page)
{
this.productlist=page.locator("h2 a")
this.addtocartbutton=page.locator(".add-to-cart-button")
this.shoppingcartlink=page.locator("//span[text()='Shopping cart']")
this.countrydd=page.locator(".country-input")
this.statedd=page.locator("#StateProvinceId")
this.termcondition=page.locator("#termsofservice")
this.checkoutbutton=page.locator(".checkout-button")
this.logoutlink=page.locator(".ico-logout")


}

async selectProduct(productName)
{
const products=await this.productlist.all();
for(const prod of products)
{
    if(await prod.textContent()===productName)
    {
        await prod.click();
        break;
    }
}

}

async clickonaddtocart()
{
    await this.addtocartbutton.click();
}
async clickonshoppingcart()
{
    await this.shoppingcartlink.click();
}

async selectcountry(countryname)
{
await this.countrydd.selectOption(countryname);
//await this.statedd.selectOption("")
}
async term()
{
    await this.termcondition.check();
}

async checkout()
{

    await this.checkoutbutton.click();
}

async clickonlogoutlink()
{
    await this.logoutlink.click();
}























}