import {test, expect} from '@playwright/test';
import {Config} from "../../../Config";


test('US001TC03_AFIN_get.spec--> statusCode=401, message= ', async ({request}) => {


    const invalidUser={

        'Content-Type': Config.contentType,
        'Accept': Config.accept,
        'x-api-key': Config.apiKey,

    };

    const invalidCoursesResponse= await request.get(`${Config.baseURL}/api/courses`,{
        headers: invalidUser
    });
    expect(invalidCoursesResponse.status()).toBe(401);

    const invalidBody=await invalidCoursesResponse.json();
    console.log(invalidBody);

    // mesaj dogrulamasi
    expect(invalidBody.message).toBe('Unauthenticated.');


    console.log('Negative test dogrulamalari gecti');









})