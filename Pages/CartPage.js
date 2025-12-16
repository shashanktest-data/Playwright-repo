export class CartPage{

constructor(page)
{
this.page=page;
this.productaddedlist=page.locator("//table//tbody//tr//td[2]")
this.logoutlink=page.locator("#logout2")


}

async selectproductfromlist(productname)
{
const productlist=await this.productaddedlist.all();

for(const reqproduct of productlist)
{
    if(await reqproduct.textContent()===productname)
    {
        return true;
        break;
    }
}


}

async clicktologout()
{
    await this.logoutlink.click();
}


















}