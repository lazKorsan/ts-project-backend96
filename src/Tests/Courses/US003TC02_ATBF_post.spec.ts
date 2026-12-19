import {test, expect} from '@playwright/test';
import {auth, createCourseNonID, nonBodyPost, POST, trueCreateCourse} from "../../utils/CoursesUtils";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('US003TC02_ATBF_post.spec.ts statusCode=422, ', async ({request}) => {


    // post sorgusu olusturma

    const nonIDResponse = await POST(
        request,
        auth,
        'api/addCourse',
        createCourseNonID
    );

    expect(nonIDResponse.status()).toBe(422);

    const nonIdBody = await nonIDResponse.json();
    console.log(nonIdBody);

    // message
    expect(nonIdBody.message).toBe('The teacher id field is required.');

    // teacher_id
    expect(nonIdBody.errors.teacher_id[0]).toBe('The teacher id field is required.');

    LoggerHelper.logInfo('Negative post testi gecti');


})


test('US003TC02_A2_ATBF_post.spec.ts --> statusCode=422', async ({request}) => {


    // post sorgusu body olmadan gonderilecek

    const nonBodyResponse = await POST(
        request,
        auth,
        'api/addCourse',
        nonBodyPost

    );
    expect(nonBodyResponse.status()).toBe(422);

    const nonBody = await nonBodyResponse.json();
    console.log(nonBody);

    expect(nonBody.message).toBe('The teacher id field is required. (and 2 more errors)');

    expect(nonBody.errors.teacher_id[0]).toBe('The teacher id field is required.');

    expect(nonBody.errors.type[0]).toBe('The type field is required.');

    expect(nonBody.errors.title[0]).toBe('The title field is required.');


    LoggerHelper.logInfo('Negative post testi gecti');































})