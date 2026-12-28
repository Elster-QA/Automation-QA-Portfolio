import fetch from 'node-fetch'
import { genNewEmailAPI } from '../../data/WeekDataAPI'

export const deleteMethodToDeleteUserAccount = async (genNewEmailAPI) => {
    const formData = new FormData()

    formData.append('email', genNewEmailAPI)
    formData.append('password', process.env.WEEK_PASS)

    const response = await fetch('https://automationexercise.com/api/deleteAccount', {
        method: 'DELETE',
        body: formData
    })

    const body = await response.json()

    return body
    
}
