import {test, expect} from '@playwright/test';
import {Config} from "../../../Config";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('US001TC02_ATID_get_get --> remark=succes, statusCode=200', async ({request}) => {


    const authHeaders={

        'Accept': Config.accept,
        'x-api-key': Config.apiKey,
        'Authorization': Config.auth
    };

    const getResponse = await request.get(`${Config.baseURL}/api/courses`, {
        headers: authHeaders
    });
    expect(getResponse.status()).toBe(200);

    const getBody= await getResponse.json();

    const idList = getBody.AddedCourseID.webinars.map((item: any) => item.id);

    const randomINDEX= Math.floor(Math.random() * idList.length);

    const randomID=idList[randomINDEX];

    // ikinci get istegi
    const courseResponse= await request.get(`${Config.baseURL}/api/course/${randomID}`,{
        headers:authHeaders
    });
    expect(courseResponse.status()).toBe(200);
    const courseBody= await courseResponse.json();
    console.log(courseBody);


    // remark
    expect(courseBody.remark).toBe('success');

    // ID dogrulama
    expect(courseBody.data.id).toBe(randomID);
    const returID=courseBody.data.id;
    LoggerHelper.logInfo(`Random ID degeri ${randomID} ile get sorgusundan donen ID ${returID} degerleri esit `);

    expect(courseBody.data).toHaveProperty('id');
    expect(courseBody.data).toHaveProperty('teacher_id');
    expect(courseBody.data).toHaveProperty('category_id');

    expect(courseBody.data.translations[0]).toHaveProperty('locale');




















})