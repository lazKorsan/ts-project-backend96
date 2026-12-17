import {test, expect} from '@playwright/test';
import {GET} from "./AdminToken.spec";
import {Config} from "../../../Config";


test('US011TC03_AFIN_get --> statusCode=\t401\t\t\t; message=\t "Unauthenticated."\t\t', async ({request}) => {


    const priceModule= await  request.get(`${Config.baseURL}/api/pricePlans`,

        {headers:{

            'content-type':'application/json',
                'Accept': 'application/json',
                'x-api-key': Config.apiKey


            }});

    expect(priceModule.status()).toBe(401);

    const body = await priceModule.json();
    console.log(body);

    // message dogrulamasi
    expect(body.message).toBe('Unauthenticated.');

    console.log('Negative Test dogrulamalari gecti');



})