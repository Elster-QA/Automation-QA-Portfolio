# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dropTest2.spec.js >> myT
- Location: tests/dropTest2.spec.js:4:5

# Error details

```
Error: locator.waitFor: Error: strict mode violation: locator('.room-card') resolved to 3 elements:
    1) <div class="card h-100 shadow-sm room-card">…</div> aka locator('.card.h-100').first()
    2) <div class="card h-100 shadow-sm room-card">…</div> aka locator('div:nth-child(2) > .card').first()
    3) <div class="card h-100 shadow-sm room-card">…</div> aka locator('div:nth-child(3) > .card')

Call log:
  - waiting for locator('.room-card') to be visible

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e3]:
    - navigation [ref=e4]:
      - generic [ref=e5]:
        - link "Shady Meadows B&B" [ref=e6] [cursor=pointer]:
          - /url: /
        - list [ref=e9]:
          - listitem [ref=e10]:
            - link "Rooms" [ref=e11] [cursor=pointer]:
              - /url: /#rooms
          - listitem [ref=e12]:
            - link "Booking" [ref=e13] [cursor=pointer]:
              - /url: /#booking
          - listitem [ref=e14]:
            - link "Amenities" [ref=e15] [cursor=pointer]:
              - /url: /#amenities
          - listitem [ref=e16]:
            - link "Location" [ref=e17] [cursor=pointer]:
              - /url: /#location
          - listitem [ref=e18]:
            - link "Contact" [ref=e19] [cursor=pointer]:
              - /url: /#contact
          - listitem [ref=e20]:
            - link "Admin" [ref=e21] [cursor=pointer]:
              - /url: /admin
    - generic [ref=e25]:
      - heading "Welcome to Shady Meadows B&B" [level=1] [ref=e26]
      - paragraph [ref=e27]: Welcome to Shady Meadows, a delightful Bed & Breakfast nestled in the hills on Newingtonfordburyshire. A place so beautiful you will never want to leave. All our rooms have comfortable beds and we provide breakfast from the locally sourced supermarket. It is a delightful place.
      - link "Book Now" [ref=e28] [cursor=pointer]:
        - /url: "#booking"
    - generic [ref=e29]:
      - generic [ref=e33]:
        - heading "Check Availability & Book Your Stay" [level=3] [ref=e34]
        - generic [ref=e36]:
          - generic [ref=e37]:
            - generic [ref=e38]: Check In
            - textbox [active] [ref=e41]: 09/04/2026
          - generic [ref=e42]:
            - generic [ref=e43]: Check Out
            - textbox [ref=e46]: 01/01/2027
          - button "Check Availability" [ref=e49] [cursor=pointer]
      - generic [ref=e52]:
        - generic [ref=e53]:
          - heading "Our Rooms" [level=2] [ref=e54]
          - paragraph [ref=e55]: Comfortable beds and delightful breakfast from locally sourced ingredients
        - generic [ref=e58]:
          - img "Single Room" [ref=e60]
          - generic [ref=e61]:
            - heading "Double" [level=5] [ref=e62]
            - paragraph [ref=e63]: Vestibulum sollicitudin, lectus ac mollis consequat, lorem orci ultrices tellus, eleifend euismod tortor dui egestas erat. Phasellus et ipsum nisl.
            - generic [ref=e65]:
              - generic [ref=e66]:
                - generic [ref=e67]: 
                - text: TV
              - generic [ref=e68]:
                - generic [ref=e69]: 
                - text: Radio
              - generic [ref=e70]:
                - generic [ref=e71]: 
                - text: Safe
          - generic [ref=e72]:
            - generic [ref=e73]: £150 per night
            - link "Book now" [ref=e74] [cursor=pointer]:
              - /url: /reservation/2?checkin=2026-04-09&checkout=2027-01-01
    - generic [ref=e76]:
      - generic [ref=e77]:
        - heading "Our Location" [level=2] [ref=e78]
        - paragraph [ref=e79]: Find us in the beautiful Newingtonfordburyshire countryside
      - generic [ref=e80]:
        - generic [ref=e84]:
          - generic [ref=e87]:
            - generic:
              - img:
                - generic [ref=e88] [cursor=pointer]
          - generic [ref=e91]:
            - generic [ref=e92]:
              - link "Pigeon" [ref=e93] [cursor=pointer]:
                - /url: https://pigeon-maps.js.org/
              - text: "|"
            - generic [ref=e94]:
              - text: ©
              - link "OpenStreetMap" [ref=e95] [cursor=pointer]:
                - /url: https://www.openstreetmap.org/copyright
              - text: contributors
        - generic [ref=e98]:
          - heading "Contact Information" [level=3] [ref=e99]
          - generic [ref=e100]:
            - generic [ref=e101]: 
            - generic [ref=e103]:
              - heading "Address" [level=5] [ref=e104]
              - paragraph [ref=e105]: Shady Meadows B&B, Shadows valley, Newingtonfordburyshire, Dilbery, N1 1AA
          - generic [ref=e106]:
            - generic [ref=e107]: 
            - generic [ref=e109]:
              - heading "Phone" [level=5] [ref=e110]
              - paragraph [ref=e111]: "012345678901"
          - generic [ref=e112]:
            - generic [ref=e113]: 
            - generic [ref=e115]:
              - heading "Email" [level=5] [ref=e116]
              - paragraph [ref=e117]: fake@fakeemail.com
          - separator [ref=e118]
          - heading "Getting Here" [level=4] [ref=e119]
          - paragraph [ref=e120]: Welcome to Shady Meadows, a delightful Bed & Breakfast nestled in the hills on Newingtonfordburyshire. A place so beautiful you will never want to leave. All our rooms have comfortable beds and we provide breakfast from the locally sourced supermarket. It is a delightful place.
    - generic [ref=e126]:
      - heading "Send Us a Message" [level=3] [ref=e127]
      - generic [ref=e128]:
        - generic [ref=e129]:
          - generic [ref=e130]: Name
          - textbox "Name" [ref=e131]
        - generic [ref=e132]:
          - generic [ref=e133]: Email
          - textbox "Email" [ref=e134]
        - generic [ref=e135]:
          - generic [ref=e136]: Phone
          - textbox "Phone" [ref=e137]
        - generic [ref=e138]:
          - generic [ref=e139]: Subject
          - textbox "Subject" [ref=e140]
        - generic [ref=e141]:
          - generic [ref=e142]: Message
          - textbox [ref=e143]
        - button "Submit" [ref=e145] [cursor=pointer]
    - contentinfo [ref=e146]:
      - generic [ref=e147]:
        - generic [ref=e148]:
          - generic [ref=e149]:
            - heading "Shady Meadows B&B" [level=5] [ref=e150]
            - paragraph [ref=e151]: Welcome to Shady Meadows, a delightful Bed & Breakfast nestled in the hills on Newingtonfordburyshire. A place so beautiful you will never want to leave. All our rooms have comfortable beds and we provide breakfast from the locally sourced supermarket. It is a delightful place.
            - generic [ref=e152]:
              - link "" [ref=e153] [cursor=pointer]:
                - /url: "#"
              - link "" [ref=e155] [cursor=pointer]:
                - /url: "#"
              - link "" [ref=e157] [cursor=pointer]:
                - /url: "#"
          - generic [ref=e159]:
            - heading "Contact Us" [level=5] [ref=e160]
            - list [ref=e161]:
              - listitem [ref=e162]:
                - generic [ref=e163]: 
                - text: Shady Meadows B&B, Shadows valley, Newingtonfordburyshire, Dilbery, N1 1AA
              - listitem [ref=e164]:
                - generic [ref=e165]: 
                - text: "012345678901"
              - listitem [ref=e166]:
                - generic [ref=e167]: 
                - text: fake@fakeemail.com
          - generic [ref=e168]:
            - heading "Quick Links" [level=5] [ref=e169]
            - list [ref=e170]:
              - listitem [ref=e171]:
                - link "Home" [ref=e172] [cursor=pointer]:
                  - /url: "#"
              - listitem [ref=e173]:
                - link "Rooms" [ref=e174] [cursor=pointer]:
                  - /url: "#"
              - listitem [ref=e175]:
                - link "Booking" [ref=e176] [cursor=pointer]:
                  - /url: "#"
              - listitem [ref=e177]:
                - link "Contact" [ref=e178] [cursor=pointer]:
                  - /url: "#"
        - separator [ref=e179]
        - generic [ref=e181]:
          - text: restful-booker-platform v2.2 Created by
          - link "Mark Winteringham" [ref=e182] [cursor=pointer]:
            - /url: http://www.mwtestconsultancy.co.uk
          - text: "- © 2019-26"
          - link "Cookie-Policy" [ref=e183] [cursor=pointer]:
            - /url: /cookie
          - text: "-"
          - link "Privacy-Policy" [ref=e184] [cursor=pointer]:
            - /url: /privacy
          - text: "-"
          - link "Admin panel" [ref=e185] [cursor=pointer]:
            - /url: /admin
  - alert [ref=e186]
```

# Test source

```ts
  1  | import { expect } from "@playwright/test"
  2  | import { dropData } from "../data/dropData2"
  3  | 
  4  | export class DropClass2 {
  5  |     constructor(page) {
  6  |         this.page = page
  7  |         this.mainBanner = page.locator('.display-4')
  8  |         this.bookNowButton = page.locator('.btn-primary')
  9  |         this.secHeader = page.locator('.display-5')
  10 |         this.inputFieldCheckIn = page.locator('.py-3').locator('.form-control').nth(0)
  11 |         this.inputFieldCheckOut = page.locator('.py-3').locator('.form-control').nth(1)
  12 |         this.checkAvailButton = page.getByRole('button', { name: 'Check Availability' })
  13 |         this.datePicker = page.getByRole('dialog', { name: 'Choose Date' })
  14 |         this.cartRoom = page.locator('.room-card')
  15 |     }
  16 | 
  17 |     visit = async () => {
  18 |         await this.page.goto('https://automationintesting.online/')
  19 |         await expect(this.page).toHaveURL(/automationintesting/)
  20 |         await expect(this.mainBanner).toHaveText(/Welcome/)
  21 |     }
  22 | 
  23 |     toPartOurRooms = async () => {
  24 |         await this.bookNowButton.nth(0).waitFor()
  25 |         await this.bookNowButton.nth(0).click()
  26 |         await expect(this.secHeader.first()).toHaveText(/Rooms/)
  27 | 
  28 |     }
  29 | 
  30 |     checkAvailBook = async () => {
  31 |         await this.inputFieldCheckIn.waitFor()
  32 |         await this.inputFieldCheckIn.fill(dropData.dataIn)
  33 |         const valueIn = await this.inputFieldCheckIn.inputValue()
  34 |         expect(valueIn).toBe(dropData.dataIn)
  35 | 
  36 | 
  37 |         await this.inputFieldCheckOut.waitFor()
  38 |         await this.inputFieldCheckOut.fill('01/01/2027')
  39 |         await expect(this.inputFieldCheckOut).toHaveValue('01/01/2027')
  40 |         await this.checkAvailButton.waitFor()
  41 |         await this.checkAvailButton.click()
  42 | 
  43 |         await this.inputFieldCheckIn.click()
  44 |         await this.datePicker.click()
  45 | 
  46 |     }
  47 | 
  48 |     bookCheapestRoom = async () => { 
> 49 |         await this.cartRoom.waitFor()
     |                             ^ Error: locator.waitFor: Error: strict mode violation: locator('.room-card') resolved to 3 elements:
  50 | 
  51 |     }
  52 | 
  53 | 
  54 | }
```