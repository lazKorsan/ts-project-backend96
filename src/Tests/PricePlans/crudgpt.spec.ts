
import { test, expect } from '@playwright/test';
import { Config } from '../../../Config';
import { LoggerHelper } from '../../utils/LoggerHelper';

test('Price Plans CRUD Lifecycle', async ({ request }) => {

    // ==========================================
    // TEST ENDPOINTS
    // ==========================================

    const tokenUrl = `${Config.baseURL}/api/token`;
    const pricePlansUrl = `${Config.baseURL}/api/pricePlans`;
    const singlePricePlanUrl = `${Config.baseURL}/api/pricePlan`;
    const createPricePlanUrl = `${Config.baseURL}/api/addPricePlan`;
    const updatePricePlanUrl = `${Config.baseURL}/api/updatePricePlan`;
    const deletePricePlanUrl = `${Config.baseURL}/api/deletePricePlan`;

    // ==========================================
    // STEP 1 - AUTHENTICATION
    // ==========================================

    const tokenResponse = await request.post(tokenUrl, {
        headers: {
            'Content-Type': Config.contentType,
            'Accept': Config.accept,
            'x-api-key': Config.apiKey,
        },
        data: {
            email: Config.adminEmail,
            password: Config.adminPassword,
        }
    });

    expect(tokenResponse.status()).toBe(200);

    const tokenBody = await tokenResponse.json();
    const accessToken = tokenBody.data.access_token;

    expect(accessToken).toBeTruthy();

    const authorization = `Bearer ${accessToken}`;

    // ==========================================
    // COMMON HEADERS
    // ==========================================

    const commonHeaders = {
        'Content-Type': Config.contentType,
        'Accept': Config.accept,
        'x-api-key': Config.apiKey,
        'Authorization': authorization
    };

    // ==========================================
    // TEST DATA
    // ==========================================

    const createPricePlanData = {
        title: 'Test Price Plans',
        dateRange: '2024-06-01 - 2024-06-30',
        discount: 20,
        capacity: 50,
        webinar_id: 2002
    };

    const updatePricePlanData = {
        title: 'Test Price Plans Update',
        dateRange: '2024-06-01 - 2024-06-30',
        discount: 25,
        capacity: 75,
        webinar_id: 2002
    };

    // ==========================================
    // STEP 2 - CREATE
    // ==========================================

    const createResponse = await request.post(createPricePlanUrl, {
        headers: commonHeaders,
        data: createPricePlanData
    });

    expect(createResponse.status()).toBe(200);

    const createResponseBody = await createResponse.json();

    expect(createResponseBody.remark).toBe('success');
    expect(createResponseBody.Message).toBe('Successfully Added.');
    expect(createResponseBody['Added Price Plans Title'])
        .toBe(createPricePlanData.title);

    expect(createResponseBody['Webinar Id'])
        .toBe(createPricePlanData.webinar_id);

    const createdPricePlanId =
        Number(createResponseBody['Added Price Plans ID']);

    expect(Number.isInteger(createdPricePlanId)).toBeTruthy();
    expect(createdPricePlanId).toBeGreaterThan(0);

    LoggerHelper.logInfo(
        `CREATE successful. Created ID: ${createdPricePlanId}`
    );

    // ==========================================
    // STEP 3 - READ
    // ==========================================

    const readResponse = await request.get(
        `${singlePricePlanUrl}/${createdPricePlanId}`,
        { headers: commonHeaders }
    );

    expect(readResponse.status()).toBe(200);

    const readResponseBody = await readResponse.json();

    expect(readResponseBody.remark).toBe('success');
    expect(readResponseBody.data.id).toBe(createdPricePlanId);
    expect(readResponseBody.data.translations[0].title).toBe(createPricePlanData.title);
    expect(readResponseBody.data.discount)
        .toBe(createPricePlanData.discount);

    expect(readResponseBody.data.capacity)
        .toBe(createPricePlanData.capacity);

    expect(readResponseBody.data.webinar_id)
        .toBe(createPricePlanData.webinar_id);

    LoggerHelper.logInfo(
        `READ successful. Verified ID: ${createdPricePlanId}`
    );

    // ==========================================
    // STEP 4 - UPDATE
    // ==========================================

    const updateResponse = await request.patch(
        `${updatePricePlanUrl}/${createdPricePlanId}`,
        {
            headers: commonHeaders,
            data: updatePricePlanData
        }
    );

    expect(updateResponse.status()).toBe(200);

    const updateResponseBody = await updateResponse.json();

    expect(updateResponseBody.remark).toBe('success');
    expect(updateResponseBody.Message).toBe('Successfully Updated.');

    expect(updateResponseBody['Updated Price Plans Title'])
        .toBe(updatePricePlanData.title);

    const updatedPricePlanId =
        Number(updateResponseBody['Updated Price Plans ID']);

    expect(updatedPricePlanId).toBe(createdPricePlanId);

    LoggerHelper.logInfo(
        `UPDATE successful. Created ID: ${createdPricePlanId}, Updated ID: ${updatedPricePlanId}`
    );

    // ==========================================
    // STEP 5 - READ AFTER UPDATE
    // ==========================================

    const verifyUpdateResponse = await request.get(
        `${singlePricePlanUrl}/${createdPricePlanId}`,
        { headers: commonHeaders }
    );

    expect(verifyUpdateResponse.status()).toBe(200);

    const verifyUpdateBody = await verifyUpdateResponse.json();

    expect(verifyUpdateBody.remark).toBe('success');
    expect(verifyUpdateBody.data.id).toBe(createdPricePlanId);
    expect(verifyUpdateBody.data.translations[0].title).toBe(updatePricePlanData.title)


    expect(verifyUpdateBody.data.discount)
        .toBe(updatePricePlanData.discount);

    expect(verifyUpdateBody.data.capacity)
        .toBe(updatePricePlanData.capacity);

    LoggerHelper.logInfo(
        `UPDATE verification successful. ID: ${createdPricePlanId}`
    );

    // ==========================================
    // STEP 6 - DELETE
    // ==========================================

    const deleteResponse = await request.delete(
        `${deletePricePlanUrl}/${createdPricePlanId}`,
        { headers: commonHeaders }
    );

    expect(deleteResponse.status()).toBe(200);

    const deleteResponseBody = await deleteResponse.json();

    expect(deleteResponseBody.remark).toBe('success');
    expect(deleteResponseBody.Message).toBe('Successfully Deleted.');

    const deletedPricePlanId =
        Number(deleteResponseBody['Deleted Price Plan Id']);

    expect(deletedPricePlanId).toBe(createdPricePlanId);

    LoggerHelper.logInfo(
        `DELETE successful. Deleted ID: ${deletedPricePlanId}`
    );

    // ==========================================
    // STEP 7 - READ AFTER DELETE
    // ==========================================

    const verifyDeleteResponse = await request.get(
        `${singlePricePlanUrl}/${createdPricePlanId}`,
        { headers: commonHeaders }
    );

    expect(verifyDeleteResponse.status()).toBe(203);

    const verifyDeleteBody = await verifyDeleteResponse.json();

    expect(verifyDeleteBody.remark).toBe('failed');

    expect(verifyDeleteBody.data.message)
        .toBe('There is not ticket for this id.');

    LoggerHelper.logInfo(
        `DELETE verification successful. ID ${createdPricePlanId} no longer exists.`
    );

    // ==========================================
    // STEP 8 - CRUD ID SUMMARY
    // ==========================================

    const pricePlanIdSummary = {
        createdPricePlanId,
        updatedPricePlanId,
        deletedPricePlanId
    };

    console.table(pricePlanIdSummary);

    LoggerHelper.logInfo('Price Plans CRUD lifecycle completed successfully.');

});
