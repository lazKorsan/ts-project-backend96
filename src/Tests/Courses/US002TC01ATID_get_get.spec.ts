import {test, expect} from '@playwright/test';
import {auth, GET} from "../../utils/CoursesUtils";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('US002TC01ATID_get_get--> statusCode=200 ve reamrk="succes" oldugu dogrulanmali', async ({request}) => {


    const allCoursesResponse = await GET(
        request,
        auth,
        'api/courses',
    );

    // statusCode kontrolu
    expect(allCoursesResponse.status()).toBe(200);

    const coursesBody= await allCoursesResponse.json();

    const idList= coursesBody.AddedCourseID.webinars.map((item : any) => item.id);
    //console.log(idList);

    // minID DEGERİNİN alinmasi
    const minID=Math.min(...idList);
    console.log(minID);

    // minID degerine get istegi gonderilmesi

    const minIDResponse = await GET(request, auth, `api/course/${minID}` );
    expect(minIDResponse.status()).toBe(200);

    const minIDBody= await minIDResponse.json();
    console.log(minIDBody);

    expect(minIDBody.remark).toBe('success');

    //  (id, teacher_id, creator_id, category_id, type, private, slug, start_date, duration, timezone) içerikleri doğrulanmali.

    expect(minIDBody.data.id).toBe(minID);
    const returnID= minIDBody.data.id;
    LoggerHelper.logInfo(`Courses modul minID degeri ${minID} ile Get sorgusundan donen ID ${returnID} degerleri esit `);

    expect(minIDBody.data.creator_id).toBe(1015);
    expect(minIDBody.data.type).toBe('webinar');
    expect(minIDBody.data.organization_price).toBe(null);
    expect(minIDBody.data.translations[0].locale).toBe('en');

    LoggerHelper.logInfo(`Dogrulama adimlari gecti`);























})