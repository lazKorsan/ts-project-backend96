import {test, expect} from '@playwright/test';
import {auth, GET, POST, trueCreateCourse, trueUpdateCourse} from "../../utils/CoursesUtils";
import {Config} from "../../../Config";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('US004TC01_ATBTID_post_patch_get.spec.ts --> statusCode=200; remark="success" ve message="Successfully Updated."', async ({request}) => {

    // post sorgusu
    // id numarasi ayrıştıracagiz
    // patch istegi gonderecegiz.
    // get istegi ile guncellemenin dogrulamasını yapacagiz.
    // updateCourse
    // degislik olmazsa yada hata verirse trueUpdateCourse  degistiirlecek. API documantasyonundan

    // POST

    const createCourse = await POST(
        request,
        auth,
        'api/addCourse',
        trueCreateCourse
    );
    expect(createCourse.status()).toBe(200);

    const createBody=await createCourse.json();
    //console.log(createBody);

    const addedCourseID= createBody['Added Course ID'];
    //console.log(addedCourseID);


    // PATCH
    const updateResponse = await request.patch(`${Config.baseURL}/api/updateCourse/${addedCourseID}`,{
        headers: auth,
        data: trueUpdateCourse
    });
    expect(updateResponse.status()).toBe(200);

    const updateBody= await updateResponse.json();
    console.log(updateBody);

    // reamrk
    expect(updateBody.remark).toBe('success');

    // Message
    expect(updateBody.Message).toBe('Successfully Updated.');

    LoggerHelper.logInfo('Dogrulama adimlari basarili');

    // ID dogrulamasi
    const updatedCourseID= updateBody['Updated Course ID'];

    expect(updatedCourseID).toBe((addedCourseID));




    // ID dogrulamasi icin get sorgusu

    const singleCourseResponse = await GET(
        request,
        auth,
        `api/course/${addedCourseID}`
    );
    expect(singleCourseResponse.status()).toBe(200);

    const courseBody=await singleCourseResponse.json();
    console.log(courseBody);

    const returnID= courseBody.data.id;

    expect(returnID).toBe(addedCourseID);
    expect(returnID).toBe(updatedCourseID);
    expect(updatedCourseID).toBe((addedCourseID));


    const ID={
        addedCourseID,
        updatedCourseID,
        returnID,
    };

    console.table(ID);





























})