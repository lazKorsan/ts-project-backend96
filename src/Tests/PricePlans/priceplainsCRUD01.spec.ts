import { test, expect } from '@playwright/test';
import { Config } from '../../../Config';
import { LoggerHelper } from '../../utils/LoggerHelper';

test('PricePlans CRUD dongusu', async ({ request }) => {
    // Her islemden sonra ID dogrulamasi yapilir
    // TOKEN -> CREATE <-> READ -> UPDATE <-> READ -> DELETE -> READ

    const tokenUrl = `${Config.baseURL}/api/token`;
    const addPriceUrl = `${Config.baseURL}/api/addPricePlan`;
    const updatePriceUrl = `${Config.baseURL}/api/updatePricePlan`;
    const deletePriceUrl = `${Config.baseURL}/api/deletePricePlan`;
    const allPricesUrl = `${Config.baseURL}/api/pricePlans`;
    const singlePriceUrl = `${Config.baseURL}/api/pricePlan`;

    // ADIM 1: TOKEN alma
    const tokenResponse = await request.post(tokenUrl, {
        headers: {
            'Content-Type': Config.contentType,
            Accept: Config.accept,
            'x-api-key': Config.apiKey,
        },
        data: {
            email: Config.adminEmail,
            password: Config.adminPassword,
        },
    });

    expect(tokenResponse.status()).toBe(200);

    const tokenBody = await tokenResponse.json();
    const authHeader = `Bearer ${tokenBody.data.access_token}`;

    LoggerHelper.logInfo('Token alma islemi basarili');

    const authHeaders = {
        'Content-Type': Config.contentType,
        Accept: Config.accept,
        'x-api-key': Config.apiKey,
        Authorization: authHeader,
    };

    const createPayload = {
        title: 'Test Price Plans',
        dateRange: '2024-06-01 - 2024-06-30',
        discount: 20,
        capacity: 50,
        webinar_id: 2002,
    };

    const updatePayload = {
        title: 'Test Price Plans Update',
        dateRange: '2024-06-01 - 2024-06-30',
        discount: 25,
        capacity: 75,
        webinar_id: 2002,
    };

    // ADIM 2: CREATE
    const createResponse = await request.post(addPriceUrl, {
        headers: authHeaders,
        data: createPayload,
    });
    expect(createResponse.status()).toBe(200);

    const createBody = await createResponse.json();
    console.log(createBody);

    expect(createBody.remark).toBe('success');
    expect(createBody.Message).toBe('Successfully Added.');
    expect(createBody['Added Price Plans Title']).toBe(createPayload.title);
    expect(createBody['Webinar Id']).toBe(createPayload.webinar_id);

    const createdId = createBody['Added Price Plans ID'];
    console.log(createdId);

    LoggerHelper.logInfo('Price Plans Create islemi basarili');

    // ADIM 3: READ (tek kayit)
    const getResponse = await request.get(`${singlePriceUrl}/${createdId}`, {
        headers: authHeaders,
    });
    expect(getResponse.status()).toBe(200);

    const getBody = await getResponse.json();
    console.log(getBody);

    const fetchedId = getBody.data.id;
    expect(fetchedId).toBe(createdId);

    LoggerHelper.logInfo(
        `Uretilen ID (${createdId}) ile get sorgusundan donen ID (${fetchedId}) esit`
    );

    // ADIM 4: UPDATE
    const updateResponse = await request.patch(`${updatePriceUrl}/${createdId}`, {
        headers: authHeaders,
        data: updatePayload,
    });
    expect(updateResponse.status()).toBe(200);

    const updateBody = await updateResponse.json();
    console.log(updateBody);

    expect(updateBody.remark).toBe('success');
    expect(updateBody.Message).toBe('Successfully Updated.');
    expect(updateBody['Updated Price Plans Title']).toBe(updatePayload.title);

    const updatedId = updateBody['Updated Price Plans ID'];
    console.log(updatedId);
    expect(updatedId).toBe(createdId);

    LoggerHelper.logInfo(
        `Uretilen ID (${createdId}) ile guncellenen ID (${updatedId}) esit`
    );
    LoggerHelper.logInfo('Update islemi basarili');

    // ADIM 5: DELETE
    const deleteResponse = await request.delete(`${deletePriceUrl}/${createdId}`, {
        headers: authHeaders,
    });
    expect(deleteResponse.status()).toBe(200);

    const deleteBody = await deleteResponse.json();
    console.log(deleteBody);

    expect(deleteBody.remark).toBe('success');
    expect(deleteBody.Message).toBe('Successfully Deleted.');

    const deletedId = Number(deleteBody['Deleted Price Plan Id']);
    console.log(deletedId);
    expect(deletedId).toBe(createdId);

    LoggerHelper.logInfo(
        `Uretilen ID (${createdId}) ile silinen ID (${deletedId}) esit`
    );

    // ADIM 6: READ (silindikten sonra dogrulama)
    const verifyDeleteResponse = await request.get(`${singlePriceUrl}/${createdId}`, {
        headers: authHeaders,
    });
    expect(verifyDeleteResponse.status()).toBe(203);

    const verifyDeleteBody = await verifyDeleteResponse.json();
    console.log(verifyDeleteBody);

    expect(verifyDeleteBody.remark).toBe('failed');
    expect(verifyDeleteBody.data.message).toBe('There is not ticket for this id.');

    LoggerHelper.logInfo('Son okuma isleminden donen statusCode 203');
});