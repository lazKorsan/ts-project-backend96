import {test, expect} from '@playwright/test';
import {Config} from "../../../Config";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('US001TC02_ATID_get_get --> teacher_id, creator_id, category_id, type, private, slug, start_date, duration, timezone', async ({request}) => {


    const authHeaders={
        'Content-Type': Config.contentType,
        'Accept': Config.accept,
        'x-api-key': Config.apiKey,
        'Authorization': Config.auth
    };

    const coursesResponse= await request.get(`${Config.baseURL}/api/courses`,{
        headers:authHeaders,
    });
    expect(coursesResponse.status()).toBe(200);

    const coursesBody = await coursesResponse.json();

    const idList= coursesBody.AddedCourseID.webinars.map((item: any) => item.id);

    const idCount=idList.length;

    const randomINDEX=Math.floor(Math.random()*idList.length);

    const randomID= idList[randomINDEX];

    const randomResponse = await request.get(`${Config.baseURL}/api/course/${randomID}`,{
        headers:authHeaders,
    });

    expect(randomResponse.status()).toBe(200);

    const randomBody=await randomResponse.json();
    console.log(randomBody);

    const returnedID=randomBody.data.id;
    expect(returnedID).toBe(randomID);
    LoggerHelper.logInfo(`Randomly uretilen ID degeri ${randomID} ile get sorgusundan donen ID ${returnedID} degerleri esittir`);

    expect(randomBody.data).toHaveProperty('teacher_id');
    expect(randomBody.data).toHaveProperty('creator_id');
    expect(randomBody.data).toHaveProperty('type');
    expect(randomBody.data).toHaveProperty('private');
    expect(randomBody.data).toHaveProperty('slug');
    expect(randomBody.data).toHaveProperty('timezone');
    expect(randomBody.data).toHaveProperty('translations');
    expect(randomBody.data.translations[0]).toHaveProperty('locale');

    LoggerHelper.logInfo('Alan kontrol testi gecti');








































});