import {test, expect} from '@playwright/test';
import {auth, GET} from "../../utils/CoursesUtils";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('US002TC03_ATID_get_get --> statusCode=203, remark="failed" ve message="There is not course for this id oldugu dogrulanmali', async ({request}) => {

    const allCoursesResponse = await GET(request, auth, 'api/courses');

    // statusCode
    expect(allCoursesResponse.status()).toBe(200);
    const coursesBody = await allCoursesResponse.json();

    // idList
    const idList = coursesBody.AddedCourseID.webinars.map((item: any) => item.id);

    // maxID
    const maxID = Math.max(...idList);
    console.log(maxID);

    const nonExisthingID = maxID + 5;

    // nonEXİSTHİNG ID ger sorgusu

    const nonExisthingResponse = await GET(request, auth, `api/course/${nonExisthingID}`);
    expect(nonExisthingResponse.status()).toBe(203);

    const nonExisthingBody = await nonExisthingResponse.json();
    console.log(nonExisthingBody);

    // remark
    expect(nonExisthingBody.remark).toBe('failed');

    // message
    expect(nonExisthingBody.data.message).toBe('There is not course for this id.');

    LoggerHelper.logInfo('Negative test dogrulamalri gecti ');


})




test('US002TC03_A2_ATID_get_get --> statusCode=200, remark="failed" ve message="No id" oldugu dogrulanmali', async ({request}) => {

    const emptyIDresponse = await GET(request, auth, 'api/course/');
    expect(emptyIDresponse.status()).toBe(203);

    const emptyIDBody = await emptyIDresponse.json();
    console.log(emptyIDBody);

    // remark
    expect(emptyIDBody.remark).toBe('failed');

    // message
    expect(emptyIDBody.data.message).toBe('No id');

    LoggerHelper.logInfo('Negative test dogrulamalari gecti ');


})

































