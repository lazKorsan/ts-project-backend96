import {test, expect} from '@playwright/test';
import {nonAuth, POST, trueCreateCourse} from "../../utils/CoursesUtils";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('US003TC03_AFBT_post.spec.ts --> statusCODE=401 oldugu dogrulanmali', async ({request}) => {


    // post sorgusu nonAuth

    const invalidResponse = await POST(
        request,
        nonAuth,
        'api/addCourse',
        trueCreateCourse
    );

    expect(invalidResponse.status()).toBe(401);
    const invalidBody= await invalidResponse.json();
    console.log(invalidBody);

    // message
    expect(invalidBody.message).toBe('Unauthenticated.');

    LoggerHelper.logInfo('Negative post sorgusu gecti');






})