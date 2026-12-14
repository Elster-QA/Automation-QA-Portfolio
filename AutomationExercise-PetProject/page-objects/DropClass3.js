import { expect } from '@playwright/test'
import { bookData } from '../data/dropData2'

export class DropClass3 {
    constructor(page) {
        this.page = page
        this.reserveNowButton = page.getByRole('button', { name: 'Reserve Now' })
        this.cancelReserveButton = page.getByRole('button', { name: 'Cancel' })
        this.alertBlock = page.locator('.alert-danger')

        this.firstNameInput = page.locator('input[name="firstname"]')
        this.lastNameInput = page.locator('input[name="lastname"]')
        this.lastEmailInput = page.locator('input[name="email"]')
        this.lastPhoneInput = page.locator('input[name="phone"]')
    }

    checkOnEmptyInput = async () => {

        await this.reserveNowButton.waitFor()
        await this.reserveNowButton.click()
        await expect(this.cancelReserveButton).toBeVisible(true)
        await this.cancelReserveButton.click()
        await expect(this.cancelReserveButton).toBeHidden(true)
        await this.reserveNowButton.click()
        await this.reserveNowButton.click()
        await expect(this.alertBlock).toBeVisible(true)
        await expect(this.alertBlockFirstInputEmpty).toBeVisible(true)
        await this.firstNameInput.fill(bookData.firstNegName)
        
        await this.reserveNowButton.click()
        await expect(this.alertBlockFirstInputEmpty).toBeHidden(true)

       


    }




}