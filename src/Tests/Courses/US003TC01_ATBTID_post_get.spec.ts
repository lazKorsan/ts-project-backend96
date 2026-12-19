import {test, expect} from '@playwright/test';
import {auth, GET} from "../../utils/CoursesUtils";
import {Config} from "../../../Config";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('US003TC01_ATBTID_post_get.spec.ts --> statusCode=200, remark"succes" ve Message= "" oldugu dogrulanmali ', async ({request}) => {

    // api/addCourse

    const createCourse={
        title:'Fizik,Kimya ve Biyoloji',
        type: 'course',
        slug: 'Sayisal Bilimler',
        start_date: 1625081400,
        duration: 60,
        capacity: 5,
        price: 20,
        description:'desc',
        teacher_id:870
    };

    const createResponse = await request.post(`${Config.baseURL}/api/addCourse`,{
        headers: auth,
        data: createCourse
    });
    expect(createResponse.status()).toBe(200);

    const createBody= await createResponse.json();
    console.log(createBody);

    expect(createBody.remark).toBe('success');
    expect(createBody.Message).toBe('Successfully Added.');

    const addedCourseID= createBody['Added Course ID'];
    console.log(addedCourseID);

    // course olusturuldugunun dogrulanmasi

    const courseResponse = await GET(request, auth, `api/course/${addedCourseID}`);
    expect(courseResponse.status()).toBe(200);

    const courseBody= await courseResponse.json();
    console.log(courseBody);

    expect(courseBody.data.id).toBe(addedCourseID);


    // dogrulama adimlari
    expect(courseBody.data.type).toBe(createCourse.type);

    // capacity
    expect(courseBody.data.capacity).toBe(createCourse.capacity);

    // ID dogrulamsi

    expect(courseBody.data.id).toBe(addedCourseID);

    LoggerHelper.logInfo(`Uretilen ID degeri ${addedCourseID} ile get den donen ıd ${courseBody.data.id} degerleri esittir `);





































})