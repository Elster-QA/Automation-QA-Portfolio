import { v4 as uuidv4 } from 'uuid'

const email = uuidv4()
const emailField = email + '@yahoo.com'
export const genNewEmailAPI = emailField


export const adressDataAPI = {
    name: 'Billy',
    email: 'BillyHoHo@mail.com',
    title: 'Mr',
    birth_date: '08',
    birth_month: '08',
    birth_year: '1995',
    firstName: 'John',
    lastName: 'Travolta',
    companyName: 'TravCinemaCompany.',
    adress: ['Gogol str.', 'p.o.Box 321', 'MillerWorldPeaceInc.'],
    adress2: ['Gogol+ str.', 'p.o.Box 3211', 'Miller2WorldPeaceInc'],
    countryName: 'Holiwood',
    stateName: 'California',
    cityName: 'All_Black',
    zipNumber: '01987',
    mobileNumber: '+3801111111'

}