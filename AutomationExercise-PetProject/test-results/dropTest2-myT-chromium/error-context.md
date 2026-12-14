# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dropTest2.spec.js >> myT
- Location: tests/dropTest2.spec.js:6:5

# Error details

```
Error: expect(locator).toBeHidden() failed

Locator:  locator('.alert-danger').locator('li').nth(4)
Expected: hidden
Received: visible
Timeout:  5000ms

Call log:
  - Expect "toBeHidden" locator('.alert-danger').locator('li').nth(4) with timeout 5000ms
  - waiting for locator('.alert-danger').locator('li').nth(4)
    2 × locator resolved to <li>size must be between 3 and 30</li>
      - unexpected value "visible"
    12 × locator resolved to <li>Lastname should not be blank</li>
       - unexpected value "visible"

```

```yaml
- listitem: Lastname should not be blank
```

# Test source

```ts
  1  | import { expect } from '@playwright/test'
  2  | import { bookData } from '../data/dropData2'
  3  | 
  4  | export class DropClass3 {
  5  |     constructor(page) {
  6  |         this.page = page
  7  |         this.reserveNowButton = page.getByRole('button', { name: 'Reserve Now' })
  8  |         this.cancelReserveButton = page.getByRole('button', { name: 'Cancel' })
  9  |         this.alertBlock = page.locator('.alert-danger')
  10 |         this.alertBlockFirstInputEmpty = page.locator('.alert-danger').locator('li').getByText('Firstname should not be blank')
  11 |         this.alertBlockFirstInputSmall = page.locator('.alert-danger').locator('li').nth(4)
  12 | 
  13 |             this.firstNameInput = page.locator('input[name="firstname"]')
  14 |     }
  15 | 
  16 |     checkOnEmptyInput = async () => {
  17 | 
  18 |         await this.reserveNowButton.waitFor()
  19 |         await this.reserveNowButton.click()
  20 |         await expect(this.cancelReserveButton).toBeVisible(true)
  21 |         await this.cancelReserveButton.click()
  22 |         await expect(this.cancelReserveButton).toBeHidden(true)
  23 |         await this.reserveNowButton.click()
  24 |         await this.reserveNowButton.click()
  25 |         await expect(this.alertBlock).toBeVisible(true)
  26 |         await expect(this.alertBlockFirstInputEmpty).toBeVisible(true)
  27 |         await this.firstNameInput.fill(bookData.firstNegName)
  28 |         await this.reserveNowButton.click()
  29 |         await expect(this.alertBlockFirstInputEmpty).toBeHidden(true)
  30 | 
  31 |         await this.firstNameInput.fill(bookData.firstFullName)
  32 |         await expect(this.alertBlockFirstInputSmall).toBeVisible(true)
  33 |         await this.reserveNowButton.click()
> 34 |         await expect(this.alertBlockFirstInputSmall).toBeHidden(true)
     |                                                      ^ Error: expect(locator).toBeHidden() failed
  35 | 
  36 | 
  37 |     }
  38 | 
  39 | 
  40 | 
  41 | 
  42 | }
```