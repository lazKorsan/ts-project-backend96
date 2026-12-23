import {test, expect} from '@playwright/test';
import {Config} from "../../../Config";


test('US001TC02_ATID_get_get --> alan kontrolu yapılacak ', async ({request}) => {

    //  (teacher_id, creator_id, category_id, type, private, slug, start_date, duration, timezone) doğrulanmalı.

    // token
    // allCourses
    // dataParcing randomID
    // GET--> randomID
    // alanlar var mı

    const commonHeaders = {
        'Content-Type': Config.contentType,
        'Accept': Config.accept,
        'x-api-key': Config.apiKey,
        'Authorization': Config.auth
    };

    // allCourses
    const coursesResponse = await request.get(`http://localhost:3001/api/courses`, {
        headers: commonHeaders,
    });
    expect(coursesResponse.status()).toBe(200);

    const coursesBody = await coursesResponse.json();

    const idList = coursesBody.AddedCourseID.webinars.map((item: any) => item.id);
    //console.log(idList);

    const idCount = idList.length;
    const randomINDEX = Math.floor(Math.random() * idCount);
    const randomID = idList[randomINDEX];

    // singleCourseResponse

    const singleResponse = await request.get(`http://localhost:3001/api/course/${randomID}`, {
        headers: commonHeaders,
    });
    expect(singleResponse.status()).toBe(200);

    const singleBody = await singleResponse.json();
    console.log(singleBody);

    // alanKontrolu
    expect(singleBody.data).toHaveProperty('teacher_id');
    expect(singleBody.data).toHaveProperty('creator_id');


})