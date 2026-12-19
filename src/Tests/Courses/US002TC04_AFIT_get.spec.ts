import {test, expect} from '@playwright/test';
import {GET, nonAuth} from "../../utils/CoursesUtils";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('US002TC04_AFIT_get--> statusCode=401 ve message="Unauthenticated." oldugu dogrulanmali', async ({request}) => {


    // get sorgusu  'api/course" tokenType nonAuth

    const invalidResponse= await GET(request, nonAuth, 'api/course/1');

    // statusCode
    expect(invalidResponse.status()).toBe(401);

    const invalidBody=await invalidResponse.json();
    console.log(invalidBody);

    // message
    expect(invalidBody.message).toBe('Unauthenticated.');

    LoggerHelper.logInfo('Negative test dogrulamalari gecti');




})