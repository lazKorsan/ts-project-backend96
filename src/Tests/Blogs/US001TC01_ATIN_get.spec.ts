import {test, expect} from '@playwright/test';
import {Config} from "../../../Config";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('US001TC01_ATIN_get --> remark=success ve statusCode=200', async ({request}) => {

    // Token alma
    const tokenResponse = await request.post(`${Config.baseURL}/api/token`, {
        headers: {
            'content-type': Config.contentType,
            'Accept': Config.accept,
            'x-api-key': Config.apiKey,
        },
        data: {
            'email': Config.adminEmail,
            'password': Config.adminPassword,
        }
    });
    expect(tokenResponse.status()).toBe(200);
    const tokenBody = await tokenResponse.json();
    //LoggerHelper.logInfo('Token alma islemi basarili');

    const tokenType = 'Bearer';
    const token = tokenBody.data.access_token;
    const auth = `${tokenType} ${token}`;


    // allCourses
    const getResponse = await request.get(`${Config.baseURL}/api/courses`, {
        headers: {
            'content-type': Config.contentType,
            'Accept': Config.accept,
            'x-api-key': Config.apiKey,
            'Authorization': auth
        }
    });
    expect(getResponse.status()).toBe(200);
    const courses = await getResponse.json();
    // console.log(JSON.stringify(courses, null, 2));
    //console.log(courses);

    expect(courses.remark).toBe('success');

    const idList = courses.AddedCourseID.webinars.map((item: any) => item.id);

    const maxID = Math.max(...idList);
    console.log(maxID);

    const minID = Math.min(...idList);
    console.log(minID);

    const idCount= idList.length;
    const randomIndex = Math.floor(Math.random() * idCount);
    const randomID= idList[randomIndex];
    console.log(randomID);
    LoggerHelper.logInfo(`Alan var mı yok mu testlerinde kullanilacak ID degeri ${randomID}`);





})