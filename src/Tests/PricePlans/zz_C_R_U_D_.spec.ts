import { test, expect } from '@playwright/test';
import { getAdminToken } from './AdminToken.spec';
import { Config } from '../../../Config';

test('US013TC01_ATBT_E2E_PricePlan_CRUD --> Create, Read, Update, Verify and Delete', async ({ request }) => {
    // 1. TOKEN & ORTAK HEADERS
    const auth = await getAdminToken(request);
    const commonHeaders = {
        'content-type': 'application/json',
        'Accept': 'application/json',
        'x-api-key': Config.apiKey,
        'Authorization': auth,
    };

    // 2. CREATE (POST)
    const createData = {
        title: 'Test Price Plans',
        dateRange: '2024-06-01 - 2024-06-30',
        discount: 20,
        capacity: 50,
        webinar_id: 2002,
    };

    const priceCreate = await request.post(`${Config.baseURL}/api/addPricePlan`, {
        headers: commonHeaders,
        data: createData,
    });

    expect(priceCreate.status()).toBe(200);
    const priceCreateResponse = await priceCreate.json();
    console.log('POST Response:', priceCreateResponse);

    expect(priceCreateResponse.remark).toBe('success');
    expect(priceCreateResponse.Message).toBe('Successfully Added.');

    const addedID = Number(priceCreateResponse['Added Price Plans ID']);
    expect(addedID).not.toBeNaN();
    console.log('Oluşturulan ID:', addedID);

    // 3. READ (GET - Oluşturma Doğrulaması)
    const singlePrice = await request.get(`${Config.baseURL}/api/pricePlan/${addedID}`, {
        headers: commonHeaders,
    });

    expect(singlePrice.status()).toBe(200);
    const singlePriceBody = await singlePrice.json();
    console.log('GET (After Create) Response:', singlePriceBody);

    expect(singlePriceBody.remark).toBe('success');

    expect(singlePriceBody.data.discount).toBe(createData.discount);
    expect(singlePriceBody.data.capacity).toBe(createData.capacity);
    expect(singlePriceBody.data.webinar_id).toBe(createData.webinar_id);

    // 4. UPDATE (PATCH)
    const updateData = {
        title: 'Test Price Plans Updated',
        dateRange: '2024-06-01 - 2024-06-30',
        discount: 25,
        capacity: 75,
        webinar_id: 2002,
    };

    const pricePatchRequest = await request.patch(`${Config.baseURL}/api/updatePricePlan/${addedID}`, {
        headers: commonHeaders,
        data: updateData,
    });

    expect(pricePatchRequest.status()).toBe(200);
    const pricePatchResponse = await pricePatchRequest.json();
    console.log('PATCH Response:', pricePatchResponse);

    expect(pricePatchResponse.remark).toBe('success');
    expect(pricePatchResponse.Message).toBe('Successfully Updated.');

    const updateID = Number(pricePatchResponse['Updated Price Plans ID']);
    expect(updateID).toBe(addedID);

    // 5. READ (GET - Güncelleme Doğrulaması)
    const updatePrice = await request.get(`${Config.baseURL}/api/pricePlan/${updateID}`, {
        headers: commonHeaders,
    });

    expect(updatePrice.status()).toBe(200);
    const updateBody = await updatePrice.json();
    console.log('GET (After Update) Response:', updateBody);

    expect(updateBody.remark).toBe('success');
    expect(updateBody.data.discount).toBe(updateData.discount);
    expect(updateBody.data.capacity).toBe(updateData.capacity);
    expect(updateBody.data.webinar_id).toBe(updateData.webinar_id);

    // 6. DELETE
    const deleteSinglePrice = await request.delete(`${Config.baseURL}/api/deletePricePlan/${addedID}`, {
        headers: commonHeaders,
    });

    expect(deleteSinglePrice.status()).toBe(200);
    const deleteBody = await deleteSinglePrice.json();
    console.log('DELETE Response:', deleteBody);

    expect(deleteBody.remark).toBe('success');
    expect(deleteBody.Message).toBe('Successfully Deleted.');

    const deletedID = Number(deleteBody['Deleted Price Plan Id']);
    expect(deletedID).toBe(addedID);

    // 7. READ (GET - Silinme Doğrulaması)
    const verifyDelete = await request.get(`${Config.baseURL}/api/pricePlan/${addedID}`, {
        headers: commonHeaders,
    });

    // Not: API'niz silinmiş kayıt için farklı bir kod (ör. 203 veya 400) döndürüyorsa 404 değerini güncelleyin.
    expect(verifyDelete.status()).toBe(203);
    console.log(`ID ${addedID} başarıyla oluşturuldu, güncellendi, silindi ve silindiği doğrulandı.`);
});