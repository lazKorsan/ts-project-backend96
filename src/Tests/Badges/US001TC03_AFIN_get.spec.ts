import {test, expect} from '@playwright/test';
import {Config} from "../../../Config";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('US001TC03_AFIN_get--> statusCode=401 ve message= "Unauthenticated."  ', async ({request}) => {

    const invalidHeaders={
        'Content-Type': Config.contentType,
        'Accept': Config.accept,
        'x-api-key': Config.apiKey,

    };

    const coursesResponse= await request.get(`${Config.baseURL}/api/courses`,{
        headers:invalidHeaders,
    });
    expect(coursesResponse.status()).toBe(401);

    const coursesBody = await coursesResponse.json();
    console.log(coursesBody);

    expect(coursesBody.message).toBe('Unauthenticated.');

    LoggerHelper.logInfo('Negative test dogrulamalri basarili');


})