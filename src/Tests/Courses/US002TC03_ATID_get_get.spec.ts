import {test, expect} from '@playwright/test';
import {authHeaders} from "../../utils/CoursesUtils";
import {Config} from "../../../Config";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('US002TC01_ATID_get_get--> remark=success ve statusCode=200', async ({request}) => {


    const allCoursesResponse = await request.get(`${Config.baseURL}/api/courses`, {

        headers: authHeaders,

    });
    expect(allCoursesResponse.status()).toBe(200);
    const coursesBody = await allCoursesResponse.json();
    //console.log(JSON.stringify(coursesBody, null, 2));

    const idList = coursesBody.AddedCourseID.webinars.map((item: any) => item.id);
    //console.log(idList);

    const maxID = Math.max(...idList);
    const nonExisthingID = maxID + 5;

    const nonExisthingResponse = await request.get(`${Config.baseURL}/api/course/${nonExisthingID}`,

        {
            headers: authHeaders,
        }
    );
    expect(nonExisthingResponse.status()).toBe(203);

    const nonExisthingBody = await nonExisthingResponse.json();
    console.log(nonExisthingBody);

    expect(nonExisthingBody.remark).toBe('failed');
    expect(nonExisthingBody.data.message).toBe('There is not course for this id.');

    LoggerHelper.logInfo('Negative Test dogrulamalari gecti');


})



test('US002TC03_ATID_get_get_A2-->', async ({request}) => {

    const nonExisthingResponse = await request.get(`${Config.baseURL}/api/course/`,

        {
            headers: authHeaders,
        }
    );
    expect(nonExisthingResponse.status()).toBe(203);

    const nonExisthingBody = await nonExisthingResponse.json();
    console.log(nonExisthingBody);

    expect(nonExisthingBody.remark).toBe('failed');
    expect(nonExisthingBody.data.message).toBe('No id');

    LoggerHelper.logInfo('Negative Test dogrulamalari gecti');
})