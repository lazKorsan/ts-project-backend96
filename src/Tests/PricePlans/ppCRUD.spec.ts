import {test, expect} from '@playwright/test';
import {Config} from "../../../Config";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('PricePlans CRUD dongusu', async ({request}) => {

    // note
    //  her islemden sonra ID dogrulamasi yapilacak
    //  TOKEN
    //  CREATE<==>READ
    //  UPDATE<==>READ
    //  DELETE<==READ

    const urlToken = `${Config.baseURL}/api/token`;
    const urlAddPrice = `${Config.baseURL}/api/addPricePlan`;
    const urlUpdatePrice = `${Config.baseURL}/api/updatePricePlan`;
    const urlDeletePrice = `${Config.baseURL}/api/deletePricePlan`;
    const urlAllPrice = `${Config.baseURL}/api/pricePlans`;
    const urlSinglePrice = `${Config.baseURL}/api/pricePlan`;

    // todo  ADIM1 TOKEN alma
    const tokenRequest = await request.post(urlToken, {
        headers: {
            'Content-Type': Config.contentType,
            'Accept': Config.accept,
            'x-api-key': Config.apiKey
        },
        data: {
            'email': Config.adminEmail,
            'password': Config.adminPassword,
        }
    });

    expect(tokenRequest.status()).toBe(200);


    // json formatina donusuturelim
    const tokenResponse = await tokenRequest.json();
    //console.log(tokenResponse);

    const tokenType = 'Bearer';
    const token = tokenResponse.data.access_token;
    const auth = `${tokenType} ${token}`;
    LoggerHelper.logInfo('Token alma islemi basarili');
    //console.log(auth);

    const commonHeaders = {
        'Content-Type': Config.contentType,
        'Accept': Config.accept,
        'x-api-key': Config.apiKey,
        'Authorization': auth,

    };

    const createData = {

        title: 'Test Price Plans',
        dateRange: '2024-06-01 - 2024-06-30',
        discount: 20,
        capacity: 50,
        webinar_id: 2002

    }

    const updateData = {

        title: 'Test Price Plans Update',
        dateRange: '2024-06-01 - 2024-06-30',
        discount: 25,
        capacity: 75,
        webinar_id: 2002

    }


    // todo ADIM2 Create

    const priceCreateRequest = await request.post(urlAddPrice, {
        headers: commonHeaders,
        data: createData
    });
    expect(priceCreateRequest.status()).toBe(200);
    const priceCreateResponse = await priceCreateRequest.json();
    console.log(priceCreateResponse);

    // remark
    expect(priceCreateResponse.remark).toBe('success');
    expect(priceCreateResponse.Message).toBe('Successfully Added.');

    const addedID = priceCreateResponse['Added Price Plans ID'];
    console.log(addedID);

    expect(priceCreateResponse['Added Price Plans Title']).toBe(createData.title);
    expect(priceCreateResponse['Webinar Id']).toBe(createData.webinar_id);


    LoggerHelper.logInfo('Price Plans Create islemi basarili');

    // todo ADIM3 READ islemleri
    const singlePrice = await request.get(`${urlSinglePrice}/${addedID}`, {headers: commonHeaders});
    expect(singlePrice.status()).toBe(200);
    const singlePriceResponse = await singlePrice.json();
    console.log(singlePriceResponse);

    const getID = singlePriceResponse.data.id;

    expect(singlePriceResponse.data.id).toBe(addedID);

    LoggerHelper.logInfo(`uretilen ID degeri ${addedID} degeri ile get sorgusundan donen ID degeri ${getID} degerleri esit`);

    // todo ADIM4 update islemleri
    const pricePatchRequest = await request.patch(`${urlUpdatePrice}/${addedID}`, {
        headers: commonHeaders,
        data: updateData
    },);
    expect(pricePatchRequest.status()).toBe(200);
    const pricePatchResponse = await pricePatchRequest.json();
    console.log(pricePatchResponse);
    expect(pricePatchResponse.remark).toBe('success');
    expect(pricePatchResponse.Message).toBe('Successfully Updated.');
    expect(pricePatchResponse['Updated Price Plans Title']).toBe(updateData.title);

    const updatedID = pricePatchResponse['Updated Price Plans ID'];
    console.log(updatedID);

    expect(updatedID).toBe(addedID);

    LoggerHelper.logInfo(`Uretilen ID degeri ${addedID} ile guncellenen ID  ${updatedID} degerleri esit`);

    LoggerHelper.logInfo('Update islemi basarili');

    // todo ADIM5 DELETE islemleri
    const deleteSinglePrice = await request.delete(`${urlDeletePrice}/${addedID}`, {headers: commonHeaders});
    expect(deleteSinglePrice.status()).toBe(200);

    const deleteSinglePriceResponse = await deleteSinglePrice.json();
    console.log(deleteSinglePriceResponse);
    expect(deleteSinglePriceResponse.remark).toBe('success');
    expect(deleteSinglePriceResponse.Message).toBe('Successfully Deleted.');

    const deletedID = Number(deleteSinglePriceResponse['Deleted Price Plan Id']);
    console.log(deletedID);

    LoggerHelper.logInfo(`Uretilen ID degeri ${addedID} ile silinen ID  ${deletedID} degerleri esit `);

    // todo ADIM6 READ islemleri

    const verfiyDelete = await request.get(`${urlSinglePrice}/${addedID}`, {headers: commonHeaders});
    expect(verfiyDelete.status()).toBe(203);

    const verfiyDeleteResponse = await verfiyDelete.json();
    console.log(verfiyDeleteResponse);

    expect(verfiyDeleteResponse.remark).toBe('failed');
    expect(verfiyDeleteResponse.data.message).toBe('There is not ticket for this id.');


    LoggerHelper.logInfo('Son okuma isleminden donen statusCode 203');


});