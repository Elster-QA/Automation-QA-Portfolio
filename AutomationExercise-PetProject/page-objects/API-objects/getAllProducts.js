import fetch from 'node-fetch'


export const getAllProductsList = async () => {
    const response = await fetch('https://automationexercise.com/api/productsList', {
        method: 'GET'
    
    })
    if (response.status !== 200) {
        throw new Error('An error occured trying to retrive the Login token')
    }
    const body = await response.json()

    return body
}
