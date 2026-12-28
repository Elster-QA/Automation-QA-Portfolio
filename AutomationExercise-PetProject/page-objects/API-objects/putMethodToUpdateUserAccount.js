import fetch from 'node-fetch'

export const putMethodToUpdateUserAccount = async (genNewEmailAPI, adressDataAPI) => {
    const formData = new FormData()
    formData.append('name', 'BillyUP')
    formData.append('email', genNewEmailAPI)
    formData.append('password', process.env.WEEK_PASS)
    formData.append('title', adressDataAPI.title)
    formData.append('birth_date', adressDataAPI.birth_date)
    formData.append('birth_month', adressDataAPI.birth_month)
    formData.append('birth_year', adressDataAPI.birth_year)
    formData.append('firstname', adressDataAPI.firstName)
    formData.append('lastname', adressDataAPI.lastName)
    formData.append('company', adressDataAPI.companyName)
    formData.append('address1', adressDataAPI.adress.join(', '))
    formData.append('address2', adressDataAPI.adress2.join(', '))
    formData.append('country', adressDataAPI.countryName)
    formData.append('zipcode', adressDataAPI.zipNumber)
    formData.append('state', adressDataAPI.stateName)
    formData.append('city', adressDataAPI.cityName)
    formData.append('mobile_number', '+3800751111111')
    
    const response = await fetch('https://automationexercise.com/api/updateAccount', {
        method: 'PUT',
        body: formData
    })

    const body = await response.json()

    return body
    
}
