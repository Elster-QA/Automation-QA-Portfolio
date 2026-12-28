import fetch from 'node-fetch'


export const getUserAccountDetailByEmail = async (genNewEmailAPI) => {
    
    const response = await fetch(`https://automationexercise.com/api/getUserDetailByEmail?email=${genNewEmailAPI}`, {
        method: 'GET'
        

    })

    const body = await response.json()

    return body

}

