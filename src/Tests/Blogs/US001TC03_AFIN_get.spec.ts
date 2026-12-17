import {test, expect} from '@playwright/test';
import {Config} from "../../../Config";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('US001TC03_AFIN_get -->  statusCode=401,  message', async ({request}) => {

    const authHeaders = {

        'Accept': Config.accept,
        'x-api-key': Config.apiKey,

    };

    const getResponse = await request.get(`${Config.baseURL}/api/courses`, {
        headers: authHeaders
    });
    expect(getResponse.status()).toBe(401);

    const getBody=await getResponse.json();
    console.log(getBody);

    expect(getBody.message).toBe('Unauthenticated.');

    LoggerHelper.logInfo('Negative Test dogrulamalari basarili');





})