import fetch from 'node-fetch'


export const postToVerifyLoginWithValidDetails = async (genNewEmailAPI) => {
    const formData = new FormData()
    formData.append('email', genNewEmailAPI)
    formData.append('password', process.env.WEEK_PASS)
    const response = await fetch('https://automationexercise.com/api/verifyLogin', {
        method: 'POST',
        body: formData

    })

    const body = await response.json()

    return body
}
