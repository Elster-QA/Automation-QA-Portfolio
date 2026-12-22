import fetch from 'node-fetch'


export const postToAllProductsList = async () => {
    const response = await fetch('https://automationexercise.com/api/productsList', {
        method: 'POST'
    
    })
    
    const body = await response.json()

    return body
}
