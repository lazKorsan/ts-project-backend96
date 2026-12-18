import {test, expect} from '@playwright/test';
import {GET, nonAuth} from "../../utils/CoursesUtils";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('US002TC04_AFIT_get --> statusCode=401, ', async ({request}) => {



    const invalidResponse = await GET(request, nonAuth, 'api/course/1');
    expect(invalidResponse.status()).toBe(401);

    const invalidBody = await invalidResponse.json();
    console.log(invalidBody);

    expect(invalidBody.message).toBe('Unauthenticated.');

    LoggerHelper.logInfo('Negative AdminFalse test dogrulamalari basarili');




})