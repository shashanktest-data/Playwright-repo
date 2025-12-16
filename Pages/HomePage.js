export class HomePage{

constructor(page)
{
this.page=page;
this.productlists=page.locator("h4 a")
this.addtocart=page.locator("//a[text()='Add to cart']")
this.cartlink=page.locator("#cartur")
this.producttext=page.locator(".col-lg-8 h2")

}
//add product to cart by name
async addproducttocart(productname)
{
    //get all product elements
const products=await this.productlists.all();
for(const prod of products)
{
    const productText=await prod.textContent();
    if(productText.trim()===productname)
    {
        await prod.click();
        break;
    }
}


this.page.once("dialog",async dialog=>{
dialog.message();
await dialog.accept();

})

await this.addtocart.click()

}

async gotocart()
{
await this.cartlink.click();
//await this.page.waitForSelector(".col-lg-8 h2")

}





}




















