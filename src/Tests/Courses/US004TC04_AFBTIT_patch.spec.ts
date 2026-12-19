import {test, expect} from '@playwright/test';
import {nonAuth, PATCH, trueUpdateCourse} from "../../utils/CoursesUtils";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('US004TC04_AFBTIT_patch.spec.ts --> statusCode=401', async ({request}) => {

    // admin false  body true ıd=true

    const invalidResponse = await PATCH(
        request,
        nonAuth,
        'api/updateCourse/1',
        trueUpdateCourse
    );

    expect(invalidResponse.status()).toBe(401);

    const invalidBody= await invalidResponse.json();
    console.log(invalidBody);

    expect(invalidBody.message).toBe('Unauthenticated.');

    LoggerHelper.logInfo('Negative test dogrulamalri gecti');


})