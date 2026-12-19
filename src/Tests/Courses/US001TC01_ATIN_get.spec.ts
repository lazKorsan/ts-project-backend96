import {test, expect, APIResponse} from '@playwright/test';
import {Config} from "../../../Config";
import {LoggerHelper} from "../../utils/LoggerHelper";
import {getIDMetrics} from "../../utils/API_Methods";
import {auth, GET} from "../../utils/CoursesUtils";


test('US001TC01_ATIN_get--> statusCode=200, remark=success', async ({request}) => {


    // token alma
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

    // get sorgusu

    const getResponse = await request.get(`${Config.baseURL}/api/courses`, {
        headers: {
            'Content-Type': Config.contentType,
            'Accept': Config.accept,
            'x-api-key': Config.apiKey,
            'Authorization': auth,
        }
    });

    expect(getResponse.status()).toBe(200);

    const getBody = await getResponse.json();
    //console.log(JSON.stringify(getBody, null, 2));

    // remark
    expect(getBody.remark).toBe('success');

    // idList almak
    const idList = getBody.AddedCourseID.webinars.map((item: any) => item.id);
    //console.log(idList);


    // minID
    const minID = Math.min(...idList);
    console.log(minID);

    // maxID
    const maxID = Math.max(...idList);
    console.log(maxID);

    // nonExisthingID
    const nonExisthingID = maxID + 5;
    console.log(nonExisthingID);

    // randomID
    const idCount = idList.length;

    const randomINDEX = Math.floor(Math.random() * idCount);

    const randomID = idList[randomINDEX];
    console.log(randomID);


});


export async function maxID(response: APIResponse, jsonPath: string): Promise<number> {
    const body = await response.json();

    // Path'i parçalayıp ID listesini doğrudan burada çıkarıyoruz
    const idList = jsonPath.split('.').reduce((acc: any[], key: string) => {
        return acc.flatMap(item => {
            if (item === null || item === undefined) return [];
            const value = item[key];
            return Array.isArray(value) ? value : [value];
        });
    }, [body])
        .filter(val => val !== undefined && val !== null)
        .map(Number);

    if (idList.length === 0) {
        throw new Error(`'${jsonPath}' yolunda herhangi bir ID bulunamadı!`);
    }

    const maxIdValue = Math.max(...idList);
    LoggerHelper.logInfo(`Max ID: ${maxIdValue}`);

    return maxIdValue;
}




test('maxID KONTROL ', async ({request}) => {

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

    // get sorgusu

    const getResponse = await request.get(`${Config.baseURL}/api/courses`, {
        headers: {
            'Content-Type': Config.contentType,
            'Accept': Config.accept,
            'x-api-key': Config.apiKey,
            'Authorization': auth,
        }
    });

    expect(getResponse.status()).toBe(200);

    expect(getResponse.status()).toBe(200);

    // Tek metotla hepsini al
    const {minID, maxID, randomID, nonExistingID} = await getIDMetrics(getResponse, 'AddedCourseID.webinars.id');

    // tek deger almak için
    // note const { maxID } = await getIDMetrics(getResponse, 'AddedCourseID.webinars.id');
    // console.log(maxID);




    console.log('En Küçük ID:', minID);
    console.log('En Büyük ID:', maxID);
    console.log('Rastgele ID:', randomID);
    console.log('Olmayan ID:', nonExistingID);


})



test('maxID KONTROL2 ', async ({request}) => {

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

    // get sorgusu

    const getResponse = await request.get(`${Config.baseURL}/api/courses`, {
        headers: {
            'Content-Type': Config.contentType,
            'Accept': Config.accept,
            'x-api-key': Config.apiKey,
            'Authorization': auth,
        }
    });

    expect(getResponse.status()).toBe(200);

    expect(getResponse.status()).toBe(200);

    // Tek metotla hepsini al
    const maxID = (await getIDMetrics(getResponse, 'AddedCourseID.webinars.id')).maxID;
    console.log(maxID);
    console.log(maxID);

    // tek deger almak için
    // note const { maxID } = await getIDMetrics(getResponse, 'AddedCourseID.webinars.id');
    // console.log(maxID);





    console.log('En Büyük ID:', maxID);



})




test('maxID almaklıklık', async ({request}) => {


    const allCoursesResponse = await GET(
        request,
        auth,
        'api/courses',
    );

    const { maxID: courseMaxID } = await getIDMetrics(allCoursesResponse, 'AddedCourseID.webinars.id');
    console.log(courseMaxID);




})