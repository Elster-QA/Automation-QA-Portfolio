import { expect } from '@playwright/test'
import { bookData } from '../data/dropData2'

export class DropClass3 {
    constructor(page) {
        this.page = page
        this.reserveNowButton = page.getByRole('button', { name: 'Reserve Now' })
        this.cancelReserveButton = page.getByRole('button', { name: 'Cancel' })
        this.alertBlock = page.locator('.alert-danger')
        this.alertBlockFirstInput = page.locator('.alert-danger').locator('li').getByText('Firstname should not be blank')


        this.firstNameInput = page.locator('input[name="firstname"]')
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
        await expect(this.alertBlockFirstInput).toBeVisible(true)
        await this.firstNameInput.fill(bookData.firstName)
        await this.reserveNowButton.click()
        await expect(this.alertBlockFirstInput).toBeHidden(true)


    }


    

}