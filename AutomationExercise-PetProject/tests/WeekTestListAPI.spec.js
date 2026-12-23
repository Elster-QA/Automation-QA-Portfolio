import {test,expect} from '@playwright/test'
import { getAllProductsList } from '../page-objects/API-objects/getAllProducts'
import { postToAllProductsList } from '../page-objects/API-objects/POSTtoAllProductsListNeg'
import { getAllBrandsList } from '../page-objects/API-objects/getAllBrandsList'
import { putToAllBrandsList } from '../page-objects/API-objects/putToAllBrandsListNeg'



test('Get all products list', async () => {
    const response = await getAllProductsList()

    expect(response.responseCode).toBe(200)
    expect(response.products).toBeDefined()
    expect(response.products.length).toBeGreaterThan(0)
})

test('postToAllProductsList', async () => {
    const response = await postToAllProductsList()

    expect(response.responseCode).toBe(405)
    expect(response.message).toBeDefined()
    expect(response.message).toBe('This request method is not supported.')
})

test('getAllBrandsList', async () => {
    const response = await getAllBrandsList()

    expect(response.responseCode).toBe(200)
    expect(response.brands).toBeDefined()
    expect(response.brands.length).toBeGreaterThan(0)
})

test('putToAllBrandsList', async () => {
    const response = await putToAllBrandsList()

    expect(response.responseCode).toBe(405)
    expect(response.message).toBeDefined()
    expect(response.message).toBe('This request method is not supported.')
})




