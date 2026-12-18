import {test, expect} from '@playwright/test';
import {auth, GET} from "../../utils/CoursesUtils";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('US002TC03_ATIF_get_get --> statusCode=203, remark=failed, message= ', async ({request}) => {

    const allCoursesResponse = await GET(request, auth, 'api/courses');
    expect(allCoursesResponse.status()).toBe(200);

    const coursesBody = await allCoursesResponse.json();

    const idList = coursesBody.AddedCourseID.webinars.map((item: any) => item.id);

    const maxID = Math.max(...idList);

    const nonExisthingID = maxID + 5;


    const nonExisthingResponse = await GET(request, auth, `api/course/${nonExisthingID}`);

    expect(nonExisthingResponse.status()).toBe(203);

    const nonBody = await nonExisthingResponse.json();
    console.log(nonBody);

    // remark
    expect(nonBody.remark).toBe('failed');
    expect(nonBody.data.message).toBe('There is not course for this id.');

    LoggerHelper.logInfo('Negative test dogrulamalari basarili');


});





test('US002TC03_A2_ATIF_get_get', async ({request}) => {

    const nonIDResponse = await GET(request, auth, 'api/course/');
    expect(nonIDResponse.status()).toBe(203);

    const nonIDBody= await nonIDResponse.json();
    console.log(nonIDBody);

    expect(nonIDBody.remark).toBe('failed');
    expect(nonIDBody.data.message).toBe('No id');
    LoggerHelper.logInfo(' A2 Negative test dogrulamalari basarili');

































})

