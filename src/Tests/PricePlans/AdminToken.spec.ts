import {APIRequestContext, expect, test} from '@playwright/test';
import {Config} from "../../../Config";


test('AdminToken', async ({request}) => {


    const tokenRequest = await request.post(`${Config.baseURL}/api/token`,
        {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'x-api-key': Config.apiKey
            },
            data: {
                'email': Config.adminEmail,
                'password': Config.adminPassword,
            }

        });


    expect(tokenRequest.status()).toBe(200);
    console.log('Token status code 200');

    const tokenResponse = await tokenRequest.json();
    console.log(tokenResponse);

    const token = tokenResponse.data.access_token;
    console.log(token);

    const tokenType = 'Bearer';

    const auth = `${tokenType} ${token}`;
    console.log(auth);


});

export async function getAdminToken(request: APIRequestContext) {


    const tokenRequest = await request.post(`${Config.baseURL}/api/token`,
        {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'x-api-key': Config.apiKey
            },
            data: {
                'email': Config.adminEmail,
                'password': Config.adminPassword,
            }

        });


    expect(tokenRequest.status()).toBe(200);
    console.log('Token status code 200');

    const tokenResponse = await tokenRequest.json();
    //console.log(tokenResponse);

    const token = tokenResponse.data.access_token;
    //console.log(token);

    const tokenType = 'Bearer';

    const auth = `${tokenType} ${token}`;
    //console.log(auth);

    return `${tokenType} ${token}`;


}


test('AdminToken02', async ({request}) => {

    const auth = await getAdminToken(request);

    console.log('Token testi geçti');


})

const endPoint = 'api/pricePlans';
const authorization = 'auth';


test('GET sorgusu', async ({request}) => {

    const auth = await getAdminToken(request);

    const priceModule = await request.get(`${Config.baseURL}/api/pricePlans`, {
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'x-api-key': Config.apiKey,
            'Authorization': auth
        }
    });

    expect(priceModule.status()).toBe(200);
    console.log('Sorgu sonucu status code 200');


});

export async function GET(request: APIRequestContext, authorization: string, endPoint: string) {

    return await request.get(`${Config.baseURL}/${endPoint}`, {
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'x-api-key': Config.apiKey,
            'Authorization': authorization
        }
    });


}



test('PriceModul Get sorgusu', async ({request}) => {

    const auth = await getAdminToken(request);

    const priceModule = await GET(request, auth, endPoint );



})





