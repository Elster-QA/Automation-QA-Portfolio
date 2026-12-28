import fetch from 'node-fetch'


export const deleteToVerifyLogin = async () => {
    const response = await fetch('https://automationexercise.com/api/verifyLogin', {
        method: 'DELETE'
    
    })
    
    const body = await response.json()

    return body
}
