import {expect} from '@playwright/test'

export class DropClass3{
    constructor(page){
        this.page = page
        this.reserveNowButton = page.getByRole('button', { name: 'Reserve Now' })
        this.cancelReserveButton = page.getByRole('button', { name: 'Cancel' })
        this.alertBlock = page.locator('.alert-danger')
        this.alertBlockFirstInput = page.locator('.alert-danger').locator('li').getByText('Lastname should not be blank')
        

        this.page = page.locator('input[name="firstname"]')
    }

    checkOnEmptyInput=async()=>{

        await this.reserveNowButton.waitFor()
        await this.reserveNowButton.click()
       await expect(this.cancelReserveButton).toBeVisible(true)
       await this.cancelReserveButton.click()
       await expect(this.cancelReserveButton).toBeHidden(true)
       await this.reserveNowButton.click()
       await this.reserveNowButton.click()
       await expect(this.alertBlock).toBeVisible(true)
       await expect(this.alertBlockFirstInput).toHaveText('Lastname should not be blank')


    }

    
// locator('tr').filter({ hasText: 'Anton' })``

}