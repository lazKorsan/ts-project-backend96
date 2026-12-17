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

    const minID = Math.min(...idList);
    console.log(`Courses Modul min ID degeri ${minID}`);


    // ikinci get sorgusu singleCourse

    const singleRequest = await request.get(`${Config.baseURL}/api/course/${minID}`,
        {
            headers: authHeaders,
        });
    expect(singleRequest.status()).toBe(200);

    const singleBody = await singleRequest.json();
    console.log(singleBody);

    // (id, teacher_id, creator_id, category_id, type, private, slug, start_date, duration, timezone
    expect(singleBody.data.teacher_id).toBe(1015);
    expect(singleBody.data.creator_id).toBe(1015);
    expect(singleBody.data.category_id).toBe(605);
    expect(singleBody.data.type).toBe('webinar');
    expect(singleBody.data.private).toBe(0);
    expect(singleBody.data.slug).toBe('Beauty-Makeup');
    expect(singleBody.data.start_date).toBe(1727814600);
    expect(singleBody.data.duration).toBe(100);
    expect(singleBody.data.timezone).toBe('America/New_York');
    expect(singleBody.data.organization_price).toBe(null);
    expect(singleBody.data.translations[0].locale).toBe('en');

    expect(singleBody.data.id).toBe(minID);

    LoggerHelper.logInfo('singleCourse dogrulama adimleri gecti');


})