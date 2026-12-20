import {APIRequestContext, APIResponse, expect, test} from '@playwright/test';
import {Config} from "../../../Config";
import {auth} from "../../utils/CoursesUtils";


test('US001TC01_ATIN_get.spec.ts --> statusCode=200, remark=""success" oldugu dogrlanmali ', async ({request}) => {

    // GET allCourses

    const coursesResponse = await request.get('api/courses', {

        headers: {

            'Accept': Config.accept,
            'x-api-key': Config.apiKey,
            'Authorization': Config.auth
        }

    });

    expect(coursesResponse.status()).toBe(200);

    const coursesBody = await coursesResponse.json();
    console.log(coursesBody);
    //console.log(JSON.stringify(coursesBody, null, 2));
    expect(coursesBody.remark).toBe('success');
    console.log('Pozitive Courses Get sorgusu geçti');

    const idList = coursesBody.AddedCourseID.webinars.map((item: any) => item.id);
    console.log(idList);

    // maxID
    const maxID = Math.max(...idList);
    console.log(maxID);

    // minID
    const minID = Math.min(...idList);
    console.log(minID);

    const nonExisthingID = maxID + 5;
    console.log(nonExisthingID);

    // randomID
    const randomINDEX = Math.floor(Math.random() * idList.length);
    console.log(randomINDEX);

    const randomID = idList[randomINDEX];
    console.log(randomID);

    const IDs = {
        maxID,
        minID,
        nonExisthingID,
        randomID
    };

    console.table(IDs);


})

export async function GET(request: APIRequestContext, tokenType: Record<string, string>, endPoint: string): Promise<APIResponse> {

    return await request.get(`${endPoint}`, {

        headers: auth

    });

}




test('US001TC01_ATIN_get.spec.tsA2', async ({request}) => {

    const coursesResponse = await GET(
        request,
        auth,
        '/api/courses',
    );
    expect(coursesResponse.status()).toBe(200);

















    













})