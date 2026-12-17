import {test, expect} from '@playwright/test';
import {Config} from "../../../Config";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('Price Plans CRUD dongusu', async ({request}) => {

    // note
    //  her adim sonunda ID dogrulamasi yapilacak.
    //  CREATE<==>READ
    //  UPDATE<==>READ
    //  DELETE<==>READ
    //  Teste hazirlik icin bazi sabit degerlerin ayarlanamsi

    const urlToken = `${Config.baseURL}/api/token`;
    const urlAllPrice = `${Config.baseURL}/api/pricePlans`;
    const urlSinglePrice = `${Config.baseURL}/api/pricePlan`;
    const urlPostPrice = `${Config.baseURL}/api/addPricePlan`;
    const urlUpdatePrice = `${Config.baseURL}/api/updatePricePlan`;
    const urlDeletePrice = `${Config.baseURL}/api/deletePricePlan`;

    // todo Token alma islemleri
    const tokenRequest = await request.post(urlToken, {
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
    expect(tokenRequest.status()).toBe(200);

    const tokenResponse = await tokenRequest.json();
    const token = tokenResponse.data.access_token;
    const tokenType = 'Bearer';
    const auth = `${tokenType} ${token}`;

    //
    const commonHeaders = {
        'Content-Type': Config.contentType,
        'Accept': Config.accept,
        'x-api-key': Config.apiKey,
        'Authorization': auth
    };

    const createData = {
        title: 'Test Price Plans',
        dateRange: '2024-06-01 - 2024-06-30',
        discount: 20,
        capacity: 50,
        webinar_id: 2002
    };
    const updateData = {
        title: 'Test Price Plans Update',
        dateRange: '2024-06-01 - 2024-06-30',
        discount: 25,
        capacity: 75,
        webinar_id: 2002
    };


    // todo ADIM1 CREATE islemleri
    const priceCreateRequest = await request.post(urlPostPrice,
        {
            headers: commonHeaders,
            data: createData

        },
    );
    // create isleminin dogrulanmasi
    expect(priceCreateRequest.status()).toBe(200);
    const priceCreateResponse = await priceCreateRequest.json();
    // console.log(priceCreateResponse);
    // remark
    expect(priceCreateResponse.remark).toBe('success');
    expect(priceCreateResponse.Message).toBe('Successfully Added.');
    expect(priceCreateResponse['Added Price Plans Title']).toBe(createData.title);
    expect(priceCreateResponse['Webinar Id']).toBe(createData.webinar_id);

    const addedID = priceCreateResponse['Added Price Plans ID'];
    console.log(`Create islemi sonunda uretilen ID degeri ${addedID}`);

    LoggerHelper.logInfo('Create islemi basarili');

    // todo ADIM2 READ
    const singlePriceRequest = await request.get(`${urlSinglePrice}/${addedID}`, {headers: commonHeaders});
    expect(singlePriceRequest.status()).toBe(200);

    const singlePriceResponse = await singlePriceRequest.json();
    //console.log(singlePriceResponse);

    expect(singlePriceResponse.remark).toBe('success');
    expect(singlePriceResponse.data.discount).toBe(createData.discount);
    expect(singlePriceResponse.data.capacity).toBe(createData.capacity);
    expect(singlePriceResponse.data.webinar_id).toBe(createData.webinar_id);
    LoggerHelper.logInfo('Read islemi basarili');

    // todo ADIM3 UPDATE islemleri
    const pricePatchRequest = await request.patch(`${urlUpdatePrice}/${addedID}`,
        {
            headers: commonHeaders,
            data: updateData
        });
    expect(pricePatchRequest.status()).toBe(200);
    const pricePatchResponse = await pricePatchRequest.json();
    //console.log(pricePatchResponse);

    expect(pricePatchResponse.remark).toBe('success');
    expect(pricePatchResponse.Message).toBe('Successfully Updated.');
    expect(pricePatchResponse['Updated Price Plans Title']).toBe(updateData.title);

    const updatedID = pricePatchResponse['Updated Price Plans ID'];
    console.log(updatedID);

    expect(updatedID).toBe(addedID);

    LoggerHelper.logInfo(`Create ID ${addedID} degeri ile Update edilen ID degeri ${updatedID} degerleri esit`);


    LoggerHelper.logInfo('Update islemi basarili');

    // todo ADIM4 DELETE islemleri
    const deleteSinglePriceRequest = await request.delete(`${urlDeletePrice}/${addedID}`, {headers: commonHeaders});
    expect(deleteSinglePriceRequest.status()).toBe(200);

    const deleteBody = await deleteSinglePriceRequest.json();
    // console.log(deleteBody);

    expect(deleteBody.remark).toBe('success');
    expect(deleteBody.Message).toBe('Successfully Deleted.');

    const deletedID = Number(deleteBody['Deleted Price Plan Id']);
    console.log(`Delete edilen ID degeri ${deletedID}`);

    expect(deletedID).toBe(addedID);
    LoggerHelper.logInfo(`Create ID ${addedID} ile Delete ID ${deletedID} degerleri esit`);

    // todo ADIM5 READ silme isleminin dogrulanmasi

    const verfiyDelete = await request.get(`${urlSinglePrice}/${addedID}`, {headers: commonHeaders});
    expect(verfiyDelete.status()).toBe(203);
    LoggerHelper.logInfo('Get istegi sonucunda ID numrasi bulunamadi');

    const verifyBody = await verfiyDelete.json();
    console.log(verifyBody);

    expect(verifyBody.remark).toBe('failed');
    expect(verifyBody.data.message).toBe('There is not ticket for this id.');

    // todo ADIM6 idLERİN listelenemsi
    const IDList = {

        addedID: addedID,
        updatedID: updatedID,
        deletedID: deletedID,
    }

    console.table(IDList);


})