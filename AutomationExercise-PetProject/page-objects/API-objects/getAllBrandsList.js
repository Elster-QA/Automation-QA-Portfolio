import fetch from 'node-fetch'


export const getAllBrandsList = async () => {
    const response = await fetch('https://automationexercise.com/api/brandsList', {
        method: 'GET'
    
    })
    
    const body = await response.json()

    return body
}
