export class LoginDemoPage{


constructor(page)
{
this.page=page;
    this.loginlink=page.locator(".ico-login");
    this.email=page.locator("#Email");
    this.password=page.locator("#Password");
    this.loginbtn=page.locator(".login-button")

}

async gotourl()
{
    await this.page.goto("https://demowebshop.tricentis.com/login")
}

async logintoDemo(uname,pwd)
{

    await this.loginlink.click();
    //await this.email.waitFor({state:"visible"})
    await this.email.fill(uname);
    await this.password.fill(pwd);
    await this.loginbtn.click();
}















}