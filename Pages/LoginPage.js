 export class LoginPage{

    constructor(page)
    {

        this.page=page;
        this.loginlink=page.locator("#login2");
        this.username=page.locator("#loginusername");
        this.password=page.locator("#loginpassword");
        this.loginbutton=page.locator("//button[text()='Log in']");


    }

    async gotoLoginPage()
    {
        await this.page.goto("https://demoblaze.com/");
        
    }

    async login(uname,pwd)
    {
        await this.loginlink.click();
        await this.username.waitFor({state:"visible"})
        await this.username.fill(uname);
        await this.password.fill(pwd);
        await this.loginbutton.click();


    }






}