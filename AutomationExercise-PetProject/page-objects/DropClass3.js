export class DropClass3{
    constructor(page){
        this.page = page
        this.reserveNowButton = page.getByRole('button', { name: 'Reserve Now' })
        this.cancelReserveButton = page.getByRole('button', { name: 'Cancel' })

        this.page = page.locator('input[name="firstname"]')
    }

    checkOnEmptyInput=async()=>{

        await this.reserveNowButton.waitFor()
        await this.reserveNowButton.click()
    }

    // 
    //     await this.cancelReserveButton.waitFor()
    //     await this.cancelReserveButton.click()



}