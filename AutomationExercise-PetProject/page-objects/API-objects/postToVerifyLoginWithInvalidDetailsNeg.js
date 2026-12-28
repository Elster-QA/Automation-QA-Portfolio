import fetch from 'node-fetch'


export const postToVerifyLoginWithInvalidDetails = async (genNewEmailAPI) => {
    const formData = new FormData()
    formData.append('email', genNewEmailAPI)
    formData.append('password', 'wrongPassword')
    const response = await fetch('https://automationexercise.com/api/verifyLogin', {
        method: 'POST',
        body: formData

    })

    const body = await response.json()

    return body
    
}

