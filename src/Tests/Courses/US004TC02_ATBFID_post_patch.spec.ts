import {test, expect} from '@playwright/test';
import {auth, nonBodyPost, PATCH, POST, trueCreateCourse} from "../../utils/CoursesUtils";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('US004TC02_ATBFID_post_patch.spec.ts--> STATUScODE=203, REMARK="succes ve ...', async ({request}) => {


    const createResponse = await POST(
        request,
        auth,
        'api/addCourse',
        trueCreateCourse
    );
    expect(createResponse.status()).toBe(200);

    const createBody = await createResponse.json();
    //console.log(createBody);

    const addedCourseID = createBody['Added Course ID'];
    //console.log(addedCourseID);

    // update islemi
    const updateResponse = await PATCH(
        request,
        auth,
        'api/updateCourse/${addedCourseID}',
        nonBodyPost
    );
    expect(updateResponse.status()).toBe(203);
    const updateBody = await updateResponse.json();
    console.log(updateBody);

    expect(updateBody.remark).toBe('failed');

    // message
    expect(updateBody.message).toBe('There is no information to update.');

    LoggerHelper.logInfo('Negative test basarili');

































})