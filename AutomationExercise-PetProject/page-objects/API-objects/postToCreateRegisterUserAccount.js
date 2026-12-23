import fetch from 'node-fetch'

export const postToCreateRegisterUserAccount = async (genNewEmail, adressData) => {
    const formData = new FormData()
    formData.append('name', 'JohnAPI')
    formData.append('email', genNewEmail)
    formData.append('password', process.env.WEEK_PASS)
    formData.append('title', 'Mr')
    formData.append('birth_date', '08')
    formData.append('birth_month', '08')
    formData.append('birth_year', '1995')
    formData.append('firstname', adressData.firstName)
    formData.append('lastname', adressData.lastName)
    formData.append('company', adressData.companyName)
    formData.append('address1', adressData.adress.join(', '))
    formData.append('address2', adressData.adress2.join(', '))
    formData.append('country', adressData.countryName)
    formData.append('zipcode', adressData.zipNumber)
    formData.append('state', adressData.stateName)
    formData.append('city', adressData.cityName)
    formData.append('mobile_number', adressData.mobileNumber)

    const response = await fetch('https://automationexercise.com/api/createAccount', {
        method: 'POST',
        body: formData
    })

    const body = await response.json()

    return body
    
}
