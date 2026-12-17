import {test, expect} from '@playwright/test';
import {Config} from "../../../Config";


test('C_R_U_D dongusu', async ({request}) => {


    // todo endPointlerin tanimlanamsi
    const urlToken = `${Config.baseURL}/api/token`;
    const urlAllPrice = `${Config.baseURL}/api/pricePlans`;
    const urlSinglePrice = `${Config.baseURL}/api/pricePlan`;
    const urlPostPrice = `${Config.baseURL}/api/addPricePlan`;
    const urlUpdatePrice = `${Config.baseURL}/api/updatePricePlan`;
    const urlDeletePrice = `${Config.baseURL}/api/deletePricePlan`;

    // todo ADIM1 Token alinmasi
    const tokenRequest = await request.post(urlToken, {
        headers: {
            'Content-Type': Config.contentType,
            'Accept': Config.accept,
            'x-api-key': Config.apiKey
        }, data: {
            'email': Config.adminEmail,
            'password': Config.adminPassword,
        }
    });

    expect(tokenRequest.status()).toBe(200);

    const tokenResponse = await tokenRequest.json();
    console.log(tokenResponse);
    const token= tokenResponse.data.access_token;

    const tokenType='Bearer';
    const auth=`${tokenType} ${token}`;





});