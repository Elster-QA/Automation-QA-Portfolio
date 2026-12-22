import {test,expect} from '@playwright/test'
import { getAllProductsList } from '../page-objects/API-objects/getAllProducts'
import { POSTtoAllProductsListNeg } from '../page-objects/API-objects/POSTtoAllProductsListNeg'



test('Get all products list', async () => {
    const response = await getAllProductsList()

    expect(response.responseCode).toBe(200)
    expect(response.products).toBeDefined()
    expect(response.products.length).toBeGreaterThan(0)
})

test('POSTtoAllProductsList', async () => {
    const response = await POSTtoAllProductsListNeg()

    expect(response.responseCode).toBe(405)
    expect(response.message).toBeDefined()
    expect(response.message).toBe('This request method is not supported.')
})


