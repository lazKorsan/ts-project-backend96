import {test, expect} from '@playwright/test';
import {Config} from "../../../Config";


test('US012TC04_AFIT_get--> statusCode=\t401\t; message=\t "Unauthenticated."\t\n', async ({request}) => {



    const singlePrice= await request.get(`${Config.baseURL}/api/pricePlan/1`,

        {
            headers: {
                'content-type': 'application/json',
                'Accept': 'application/json',
                'x-api-key': Config.apiKey

            }
        }

        );

    expect(singlePrice.status()).toBe(401);
    const responseBody = await singlePrice.json();
    console.log(responseBody);

    expect(responseBody.message).toBe('Unauthenticated.');

    console.log('Dogrulama adimlari gecti');






})