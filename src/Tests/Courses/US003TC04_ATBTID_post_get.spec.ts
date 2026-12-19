import {test, expect} from '@playwright/test';
import {auth, GET, POST, trueCreateCourse, verifyStatusCode} from "../../utils/CoursesUtils";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('US003TC04_ATBTID_post_get.spec.ts --> ID dogrulamasi yapilmali ', async ({request}) => {


    // pozitive post sorgusu
    // id numarasi ayristirilmali
    // get sorgusu singelEcOURSE
    // ID dogrulamsi yapilmali


    const postResponse = await POST(
        request,
        auth,
        'api/addCourse',
        trueCreateCourse
    );
    expect(postResponse.status()).toBe(200);

    const postBody = await postResponse.json();
    //console.log(postBody);


    const addedID = 'Added Course ID';

    let addedCourseID = postBody[addedID];

    addedCourseID = postBody['Added Course ID'];


    //console.log(addedCourseID);


    // addedCourseID DEGERİNE get sorgusu yapilmasi
    const courseResponse = await GET(
        request,
        auth,
        `api/course/${addedCourseID}`
    );
    expect(courseResponse.status()).toBe(200);

    const courseBody = await courseResponse.json();
    //console.log(courseBody);

    expect(courseBody.data.id).toBe(addedCourseID);
    const returnID = courseBody.data.id;

    LoggerHelper.logInfo(`Uretilen ID degeri ${addedCourseID} ile get donen ID degeri ${courseBody.data.id} esittir`);


    const ID = {
        addedCourseID,
        returnID

    };

    console.table(ID);


})