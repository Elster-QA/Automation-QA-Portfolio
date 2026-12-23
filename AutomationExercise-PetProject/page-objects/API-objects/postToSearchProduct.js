import fetch from 'node-fetch'

export const postToSearchProduct = async () => {
    const formData = new FormData()
    formData.append('search_product', 'jean')

    const response = await fetch('https://automationexercise.com/api/searchProduct', {
        method: 'POST',
        body: formData
    })

    const body = await response.json()

    return body
    
}
