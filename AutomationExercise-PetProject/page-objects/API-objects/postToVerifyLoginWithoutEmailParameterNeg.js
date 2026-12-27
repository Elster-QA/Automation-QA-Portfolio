import fetch from 'node-fetch'


export const postToVerifyLoginWithoutEmailParameter = async () => {
    const formData = new FormData()
    formData.append('password', process.env.WEEK_PASS)
    const response = await fetch('https://automationexercise.com/api/verifyLogin', {
        method: 'POST',
        body: formData

    })

    const body = await response.json()

    return body
}
