import {test, expect} from '@playwright/test';
import {auth, GET, PATCH, trueUpdateCourse} from "../../utils/CoursesUtils";
import {getIDMetrics} from "../../utils/API_Methods";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('US004TC03_ATBTIF_get_patch.spec.ts --> statusCode=203, remark="failed" ... oldugu dogrulanmali', async ({request}) => {

    // olmayan ID ye patch istegi atacagiz
    // get istegi nonExisthingID cikarilmasi
    // patch

    const coursesResponse = await GET(
        request,
        auth,
        'api/courses'
    );
    expect(coursesResponse.status()).toBe(200);

    const coursesBody = await coursesResponse.json();

    const {nonExistingID} = await getIDMetrics(coursesResponse, 'AddedCourseID.webinars.id');
    console.log(nonExistingID);

    // PATCH

    const updateResponse = await PATCH(
        request,
        auth,
        `api/updateCourse/${nonExistingID}`,
        trueUpdateCourse
    );
    expect(updateResponse.status()).toBe(203);

    const updateBody = await updateResponse.json();
    console.log(updateBody);

    // remark
    expect(updateBody.remark).toBe('failed');

    expect(updateBody.data.message).toBe('There is not course for this id.');


    LoggerHelper.logInfo('Negative test dogrulamalri gecti');


})




test('US004TC03_ATBTIF_get_patch.spec.ts --> statusCOEDE=  REMARK', async ({request}) => {

    // PATCH

    const invalidIDResponse = await PATCH(
        request,
        auth,
        'api/updateCourse',
        trueUpdateCourse
    );

    expect(invalidIDResponse.status()).toBe(203);

    const invalidIDBody= await invalidIDResponse.json();
    console.log(invalidIDBody);

    expect(invalidIDBody.remark).toBe('failed');

    expect(invalidIDBody.data.message).toBe('No id');

    LoggerHelper.logInfo('Negative test dogrulamalri gecti');


})






























