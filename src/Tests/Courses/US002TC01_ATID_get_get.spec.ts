import {test, expect} from '@playwright/test';
import {auth, GET} from "../../utils/CoursesUtils";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('US002TC01_ATID_get_get --> statusCode=200, remark=success', async ({request}) => {


    const getAllCoursesResponse = await GET(request, auth, `api/courses`);

    expect(getAllCoursesResponse.status()).toBe(200);

    const coursesBody = await getAllCoursesResponse.json();

    const idList = coursesBody.AddedCourseID.webinars.map((item: any) => item.id);
    //console.log(idList);

    const minID = Math.min(...idList);
    // console.log(minID);

    const minResponse = await GET(request, auth, `api/course/${minID}`);
    expect(minResponse.status()).toBe(200);

    const minBody = await minResponse.json();
    console.log(minBody);

    // remark
    expect(minBody.remark).toBe('success');

    // (id, teacher_id, creator_id, category_id, type, private, slug, start_date, duration, timezone) içerikleri doğrulanmali.

    expect(minBody.data.id).toBe(minID);
    const returnID= minBody.data.id;
    LoggerHelper.logInfo(
        `Get all courses sorgusundan donen ID degeri ${minID} ile get sorgusundan donen ID degeri ${returnID} esittri `
    )

    expect(minBody.data.teacher_id).toBe(1015);
    expect(minBody.data.type).toBe('webinar');
    expect(minBody.data.organization_price).toBe(null);

    // translations altına inmek
    expect(minBody.data.translations[0].locale).toBe('en');

    LoggerHelper.logInfo('Min ID ye yapilan testler basarili');


})