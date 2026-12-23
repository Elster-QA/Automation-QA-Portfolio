import fetch from 'node-fetch'


export const putToAllBrandsList = async () => {
    const response = await fetch('https://automationexercise.com/api/brandsList', {
        method: 'PUT'
    
    })
    
    const body = await response.json()

    return body
}
