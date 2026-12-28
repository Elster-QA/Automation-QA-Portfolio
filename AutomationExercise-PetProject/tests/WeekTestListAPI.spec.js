import { test, expect } from '@playwright/test'
import { getAllProductsList } from '../page-objects/API-objects/getAllProducts'
import { postToAllProductsList } from '../page-objects/API-objects/POSTtoAllProductsListNeg'
import { getAllBrandsList } from '../page-objects/API-objects/getAllBrandsList'
import { putToAllBrandsList } from '../page-objects/API-objects/putToAllBrandsListNeg'
import { postToSearchProduct } from '../page-objects/API-objects/postToSearchProduct'
import { postToSearchProductWithoutParameter } from '../page-objects/API-objects/postToSearchProductWithoutParameterNeg'
import { postToCreateRegisterUserAccount } from '../page-objects/API-objects/postToCreateRegisterUserAccount'
import { adressDataAPI, genNewEmailAPI } from '../data/WeekDataAPI'
import { postToVerifyLoginWithValidDetails } from '../page-objects/API-objects/postToVerifyLoginWithValidDetails'
import { postToVerifyLoginWithoutEmailParameter } from '../page-objects/API-objects/postToVerifyLoginWithoutEmailParameterNeg'
import { deleteToVerifyLogin } from '../page-objects/API-objects/deleteToVerifyLoginNeg'
import {getUserAccountDetailByEmail} from '../page-objects/API-objects/getUserAccountDetailByEmail'
import {postToVerifyLoginWithInvalidDetails} from '../page-objects/API-objects/postToVerifyLoginWithInvalidDetailsNeg'
import {putMethodToUpdateUserAccount} from '../page-objects/API-objects/putMethodToUpdateUserAccount'
import {deleteMethodToDeleteUserAccount} from '../page-objects/API-objects/deleteMethodToDeleteUserAccount'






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

test('postToSearchProduct', async () => {
    const response = await postToSearchProduct()

    expect(response.responseCode).toBe(200)
    expect(response.products).toBeDefined()
    expect(response.products.some(product => product.name.toLowerCase().includes('jean'))).toBe(true)
})

test('postToSearchProductWithoutParameter', async () => {
    const response = await postToSearchProductWithoutParameter()

    expect(response.responseCode).toBe(400)
    expect(response.message).toBeDefined()
    expect(response.message).toBe('Bad request, search_product parameter is missing in POST request.')
})


test.describe('UnionSERIALStest', () => {

    test.describe.configure({ mode: 'serial' })


    test('postToCreateRegisterUserAccount', async () => {
        const response = await postToCreateRegisterUserAccount(genNewEmailAPI, adressDataAPI)

        expect(response.responseCode).toBe(201)
        expect(response.message).toBeDefined()
        expect(response.message).toBe('User created!')
    })

    test('postToVerifyLoginWithValidDetails', async () => {
        const response = await postToVerifyLoginWithValidDetails(genNewEmailAPI)

        expect(response.responseCode).toBe(200)
        expect(response.message).toBeDefined()
        expect(response.message).toBe('User exists!')
    })

    test('postToVerifyLoginWithInvalidDetails', async () => {
    const response = await postToVerifyLoginWithInvalidDetails(genNewEmailAPI)

    expect(response.responseCode).toBe(404)
    expect(response.message).toBeDefined()
    expect(response.message).toBe('User not found!')
    
})

test('getUserAccountDetailByEmail', async () => {
    const response = await getUserAccountDetailByEmail(genNewEmailAPI)

    expect(response.responseCode).toBe(200)
    expect(response.user).toBeDefined()
    expect(response.user.email.toLowerCase().includes(genNewEmailAPI.toLowerCase())).toBe(true)
    
})

test('putMethodToUpdateUserAccount', async () => {
        const response = await putMethodToUpdateUserAccount(genNewEmailAPI, adressDataAPI)

        expect(response.responseCode).toBe(200)
        expect(response.message).toBeDefined()
        expect(response.message).toBe('User updated!')
    })

    test('deleteMethodToDeleteUserAccount', async () => {
        const response = await deleteMethodToDeleteUserAccount(genNewEmailAPI)

        expect(response.responseCode).toBe(200)
        expect(response.message).toBeDefined()
        expect(response.message).toBe('Account deleted!')
    })



})

test('postToVerifyLoginWithoutEmailParameter', async () => {
    const response = await postToVerifyLoginWithoutEmailParameter()

    expect(response.responseCode).toBe(400)
    expect(response.message).toBeDefined()
    expect(response.message).toBe('Bad request, email or password parameter is missing in POST request.')
})

test('deleteToVerifyLogin', async () => {
    const response = await deleteToVerifyLogin()

    expect(response.responseCode).toBe(405)
    expect(response.message).toBeDefined()
    expect(response.message).toBe('This request method is not supported.')
})



