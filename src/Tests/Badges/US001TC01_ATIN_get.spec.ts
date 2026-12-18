import {test, expect} from '@playwright/test';
import {Config} from "../../../Config";


test('US001TC01_ATIN_get --> statusCode=200 ve remark=success', async ({request}) => {

    // token
    const tokenResponse = await request.post(`${Config.baseURL}/api/token`, {
        headers: {
            'Content-Type': Config.contentType,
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

    const tokenType = 'Bearer';
    const token = tokenBody.data.access_token;
    const auth = `${tokenType} ${token}`;

    // allCourses
    const getResponse = await request.get(`${Config.baseURL}/api/courses`, {
        headers: {
            'Content-Type': Config.contentType,
            'Accept': Config.accept,
            'x-api-key': Config.apiKey,
            'Authorization': auth
        }
    });
    expect(getResponse.status()).toBe(200);

    const courses = await getResponse.json();
    console.log(JSON.stringify(courses, null, 2));

    expect(courses.remark).toBe('success');

    const idList = courses.AddedCourseID.webinars.map((item: any) => item.id);
    console.log(idList);

    const maxID = Math.max(...idList);
    console.log(maxID);

    const minID = Math.min(...idList);
    console.log(minID);

    // randomINDEX
    const idCount = idList.length;
    const randomINDEX = Math.floor(Math.random() * idCount);

    const randomID = idList[randomINDEX];
    console.log(randomID);


})