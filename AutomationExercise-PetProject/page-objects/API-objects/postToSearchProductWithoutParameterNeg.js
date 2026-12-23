import fetch from 'node-fetch'


export const postToSearchProductWithoutParameter = async () => {
    const response = await fetch('https://automationexercise.com/api/searchProduct', {
        method: 'POST'
    
    })
    
    const body = await response.json()

    return body
}
