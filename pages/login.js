//create a class

exports.LoginPage = class LoginPage {

    constructor(page) {
        this.page = page
        this.usernameTextfield = page.getByRole('textbox', { name: 'Username' })
        this.passwordTextfield = page.getByRole('textbox', { name: 'Password' })
        this.loginButton = page.getByRole('button', { name: ' Login' })
    }
    async gotoLoginPage() {
        await this.page.goto('https://the-internet.herokuapp.com/login');
    }
    async login(username, password) {
        await this.usernameTextfield.fill(username)
        await this.passwordTextfield.fill(password)
        await this.loginButton.click()
    }
   

}