import {test, expect} from '@playwright/test';
import {Config} from "../../../Config";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('Crud dongusu', async ({request}) => {


    // todo  CRUD
    //  Create<==>Read
    //  Updata<==>Read
    //  Delete<==>Read
    //  TOKEN alma

    // todo EndPoints
    const urlToken = `${Config.baseURL}/api/token`;
    const urlAllPirce = `${Config.baseURL}/api/pricePlans`;
    const urlSinglePrice = `${Config.baseURL}/api/pricePlan`;
    const urlPostPrice = `${Config.baseURL}/api/addPricePlan`;
    const urlPatchPrice = `${Config.baseURL}/api/updatePricePlan`;
    const urlDeletePrice = `${Config.baseURL}/api/deletePricePlan`;


    const tokenRequest = await request.post(urlToken, {
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'x-api-key': Config.apiKey
        },
        data: {
            'email': Config.adminEmail,
            'password': Config.adminPassword,
        }
    });

    // token alma basarili mi
    expect(tokenRequest.status()).toBe(200);
    LoggerHelper.logInfo('Token testi gecti');

    // sonuclarin islenmesi
    const tokenResponse = await tokenRequest.json();
    //console.log(tokenResponse);

    const token = tokenResponse.data.access_token;
    console.log(token);
    const auditType = 'Bearer';
    const auth = `${auditType} ${token}`;
    console.log(auth);

    // genel headers pozitive testler icin
    const commonHeadres = {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'x-api-key': Config.apiKey,
        'Authorization': auth
    };

    // create pricePlan
    const createData = {

        title: 'Test Price Plans',
        dateRange: '2024-06-01 - 2024-06-30',
        discount: 20,
        capacity: 50,
        webinar_id: 2002,
    };

    // updatePricePlan
    const upDateData = {
        title: 'Test Price Plans Update',
        dateRange: '2024-06-01 - 2024-06-30',
        discount: 25,
        capacity: 75,
        webinar_id: 2002,
    };

    const priceCreateRequest = await request.post(urlPostPrice, {headers: commonHeadres, data: createData});
    expect(priceCreateRequest.status()).toBe(200);

    const priceCreateResponse = await priceCreateRequest.json();
    console.log(priceCreateResponse);

    expect(priceCreateResponse.remark).toBe('success');
    LoggerHelper.logInfo('PriceCreate islemi basarili');

    expect(priceCreateResponse.Message).toBe('Successfully Added.');

    const addedPircePlansID = 'Added Price Plans ID';
    const addedID = priceCreateResponse[addedPircePlansID];
    console.log('Price Plans Create islemi sonrasi uretilen ID numarasi', addedID);

    const addedPricePlansTitle = 'Added Price Plans Title';
    expect(priceCreateResponse[addedPricePlansTitle]).toBe(createData.title);
    expect(priceCreateResponse['Webinar Id']).toBe(createData.webinar_id);
    console.log('WebinarID karsilatirmasi basarili');

    // todo API yaniti ile dogrulama
    const singlePrice = await request.get(`${urlSinglePrice}/${addedID}`,
        {headers: commonHeadres});
    expect(singlePrice.status()).toBe(200);
    statusCodeLog(200);

    const singlePriceBody = await singlePrice.json();
    console.log(singlePriceBody);

    // todo dogrulama adimlari
    expect(singlePriceBody.remark).toBe('success');
    expect(singlePriceBody.data.discount).toBe(createData.discount);
    expect(singlePriceBody.data.webinar_id).toBe(createData.webinar_id);
    expect(singlePriceBody.data.capacity).toBe(createData.capacity);
    expect(singlePriceBody.data.translations[0].title).toBe(createData.title);
    LoggerHelper.logInfo('<==Read islemi basarili==>');

    // todo update islemleri
    LoggerHelper.logInfo('<==Update islemleri basliyor==>')
    const pricePatchRequest = await request.patch(`${urlPatchPrice}/${addedID}`,
        {
            headers: commonHeadres,
            data: upDateData
        }
    );

    expect(pricePatchRequest.status()).toBe(200);
    statusCodeLog(200);

    const pricePatchResponse = await pricePatchRequest.json();
    console.log(pricePatchResponse);

    expect(pricePatchResponse.remark).toBe('success');
    remarkLog('Update');

    expect(pricePatchResponse.Message).toBe('Successfully Updated.');

    const updatedPricePlansID = 'Updated Price Plans ID';
    const updatedID = pricePatchResponse[updatedPricePlansID];

    expect(pricePatchResponse['Updated Price Plans Title']).toBe(upDateData.title);

    LoggerHelper.logInfo('<==Update islemi basarili==>');

    // todo update dogrulamasi
    LoggerHelper.logInfo('<==Update Dogrulama islemleri==>')
    const updatePrice= await request.get(`${urlSinglePrice}/${updatedID}`,{headers: commonHeadres});

    // todo get sorgusu dogrulama islemleri
    expect(updatePrice.status()).toBe(200);
    statusCodeLog(200);
    const updateBody=await updatePrice.json();
    console.log(updateBody);

    expect(updateBody.remark).toBe('success');
    remarkLog('Update');
    expect(updateBody.data.discount).toBe(upDateData.discount);
    expect(updateBody.data.webinar_id).toBe(upDateData.webinar_id);
    expect(updateBody.data.capacity).toBe(upDateData.capacity);
    expect(updateBody.data.translations[0].title).toBe(upDateData.title);
    LoggerHelper.logInfo('<==Update islemi basarili==>');

    // todo Delete islemleri
    LoggerHelper.logInfo('<==Delete islemleri basliyor==>');

    const deleteSinglePrice= await request.delete(`${urlDeletePrice}/${addedID}`,{headers: commonHeadres});

    LoggerHelper.logInfo('<==Delete dogrulama islemleri basliyor==>');
    expect(deleteSinglePrice.status()).toBe(200);
    statusCodeLog(200);

    const deleteBody= await  deleteSinglePrice.json();
    console.log(deleteBody);

    expect(deleteBody.remark).toBe('success');
    remarkLog('Delete');

    expect(deleteBody.Message).toBe('Successfully Deleted.');

    const deletedPricePlanID='Deleted Price Plan Id';
    const deletedID = Number(deleteBody[deletedPricePlanID]);
    console.log(deletedID);

    expect(deletedID).toBe(addedID);

    console.log(`Delete isleminden donen ID degeri ${addedID} ile Create ID isleminden donen ID ${deletedID} degerleri esit`)

    LoggerHelper.logInfo('Delete islemleri basarili==>');


    // todo delete isleminin dogrulanmasi

    const verifyDelete = await request.get(`${urlSinglePrice}/${addedID}`,{headers: commonHeadres});

    expect(verifyDelete.status()).toBe(203);
    statusCodeLog(203);

    const verfiyDeleteBody= await verifyDelete.json();
    console.log(verfiyDeleteBody);

    expect(verfiyDeleteBody.remark).toBe('failed');
    expect(verfiyDeleteBody.data.message).toBe('There is not ticket for this id.');

    LoggerHelper.logInfo(`ID ${addedID} başarıyla oluşturuldu, güncellendi, silindi ve silindiği doğrulandı.`);


    const table={

        'addedID': addedID,
    'updatedID': updatedID,
        'deletedID': deletedID,


    };

    console.table(table);



















});

export async function statusCodeLog(statusCode: number) {
    LoggerHelper.logInfo(`Status Code dogrulamasi basarili \x1b[31m${statusCode}\x1b[0m `);
}

async function remarkLog(process: string) {
    LoggerHelper.logInfo(`${process} islemi sonucu "\x1b[31mremark\x1b[0m" bilgisi "\x1b[31msuccess\x1b[0m" `);
}
