import { expect } from '@playwright/test'

export class WeekNavigation {
    constructor(page) {
        this.page = page
        this.logo = page.locator('[class="logo pull-left"]')
        this.loginButton = page.getByRole('link', { name: ' Signup / Login' })
        this.productPageButton = page.getByRole('link', { name: ' Products' })
        this.adCloseButtonProductsPage3 = page.locator('iframe[name="aswift_3"]').contentFrame().getByRole('button', { name: 'Close ad' })
        this.adCloseButtonProductsPage2 = page.locator('iframe[name="aswift_2"]').contentFrame().getByRole('button', { name: 'Close ad' })
        this.basketPageButton = page.getByRole('link', { name: ' Cart' })
        this.contactUsButton = page.locator('a[href="/contact_us"]')
        this.homeButton = page.getByRole('link', { name: ' Home' })
        this.deleteAccButton = page.getByRole('link', { name: ' Delete Account' })
        this.titleAccess = page.locator('[data-qa="account-deleted"]')
        this.continueButton = page.locator('[data-qa="continue-button"]')

    }

    visit = async () => {
        await this.page.goto('https://automationexercise.com/')
        await expect(this.page).toHaveURL(/\/automationexercise/)
        await expect(this.logo).toBeVisible()

    }

    ifVisibleAdClose = async () => {//Это метода "если"), конструкция проаста: если мы видим елемент (await this.adCloseButtonProductsPage.isVisible()), то делаем клик по нему ({await this.adCloseButtonProductsPage.click()})
        if (await this.adCloseButtonProductsPage3.isVisible()) {
            await this.adCloseButtonProductsPage3.click()
        } else if (await this.adCloseButtonProductsPage2.isVisible()) {
            await this.adCloseButtonProductsPage2.click()
        }
    }

    goToSignupPage = async () => {
        await this.loginButton.waitFor()
        await this.loginButton.click()
        await expect(this.page).toHaveURL(/\/login/)


    }

    goToProductsPage = async () => {
        await this.productPageButton.waitFor()
        await this.productPageButton.click()
        await this.ifVisibleAdClose()//Это метода "если"), конструкция проаста: если мы видим елемент (await this.adCloseButtonProductsPage.isVisible()), то делаем клик по нему ({await this.adCloseButtonProductsPage.click()})
        await expect(this.page).toHaveURL(/\/products/)
    }

    goToBasketPage = async () => {
        await this.basketPageButton.waitFor()
        await this.basketPageButton.click()
        await expect(this.page).toHaveURL(/\/view_cart/)

    }

    goToContactUsPage = async () => {
        await this.contactUsButton.waitFor()
        await this.contactUsButton.click()
        await expect(this.page).toHaveURL(/\/contact_us/)
    }

    goToHomePage = async () => {
        await this.homeButton.waitFor()
        await this.homeButton.click()
        await expect(this.page).toHaveURL('/')
    }

    goToDeleteAccount = async () => {
        await this.deleteAccButton.waitFor()
        await this.deleteAccButton.click()
        await expect(this.page).toHaveURL(/delete_account/)
        await expect(this.titleAccess).toHaveText('Account Deleted!')
        await this.continueButton.waitFor()
        await this.continueButton.click()
        
    }

    
}