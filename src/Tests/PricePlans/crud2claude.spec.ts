import { test, expect } from '@playwright/test';
import { Config } from '../../../Config';
import { LoggerHelper } from '../../utils/LoggerHelper';

interface PricePlanPayload {
    title: string;
    dateRange: string;
    discount: number;
    capacity: number;
    webinar_id: number;
}

const endpoints = {
    token: `${Config.baseURL}/api/token`,
    getPricePlan: (id: number) => `${Config.baseURL}/api/pricePlan/${id}`,
    createPricePlan: `${Config.baseURL}/api/addPricePlan`,
    updatePricePlan: (id: number) => `${Config.baseURL}/api/updatePricePlan/${id}`,
    deletePricePlan: (id: number) => `${Config.baseURL}/api/deletePricePlan/${id}`,
};

const baseHeaders = {
    'Content-Type': Config.contentType,
    'Accept': Config.accept,
    'x-api-key': Config.apiKey,
};

test.describe('Price Plan API', () => {
    test('should create, read, update and delete a price plan', async ({ request }) => {
        const createPayload: PricePlanPayload = {
            title: `Test Price Plan ${Date.now()}`,
            dateRange: '2024-06-01 - 2024-06-30',
            discount: 20,
            capacity: 50,
            webinar_id: 2002,
        };

        const updatePayload: PricePlanPayload = {
            ...createPayload,
            title: `${createPayload.title} Updated`,
            discount: 25,
            capacity: 75,
        };

        let authHeaders: Record<string, string>;
        let pricePlanId: number | undefined;
        let isDeleted = false;

        await test.step('Authenticate as admin', async () => {
            const response = await request.post(endpoints.token, {
                headers: baseHeaders,
                data: {
                    email: Config.adminEmail,
                    password: Config.adminPassword,
                },
            });
            expect(response.status()).toBe(200);

            const body = await response.json();
            const accessToken = body.data.access_token;
            expect(accessToken).toBeTruthy();

            authHeaders = { ...baseHeaders, Authorization: `Bearer ${accessToken}` };
        });

        try {
            await test.step('Create a price plan', async () => {
                const response = await request.post(endpoints.createPricePlan, {
                    headers: authHeaders,
                    data: createPayload,
                });
                expect(response.status()).toBe(200);

                const body = await response.json();
                // ID, diğer kontroller patlasa da temizlik yapılabilsin diye önce alınır
                pricePlanId = Number(body['Added Price Plans ID']);

                expect(body).toMatchObject({
                    remark: 'success',
                    Message: 'Successfully Added.',
                    'Added Price Plans Title': createPayload.title,
                    'Webinar Id': createPayload.webinar_id,
                });
                expect(Number.isInteger(pricePlanId)).toBe(true);
                expect(pricePlanId).toBeGreaterThan(0);

                LoggerHelper.logInfo(`Price plan created. ID: ${pricePlanId}`);
            });

            await test.step('Read the created price plan', async () => {
                const response = await request.get(endpoints.getPricePlan(pricePlanId!), {
                    headers: authHeaders,
                });
                expect(response.status()).toBe(200);

                const body = await response.json();
                console.log(body);
                expect(body.remark).toBe('success');
                expect(body.data).toMatchObject({


                    discount: createPayload.discount,
                    capacity: createPayload.capacity,
                    webinar_id: createPayload.webinar_id,
                });
                expect(body.data.translations[0].title).toBe(createPayload.title);
            });

            await test.step('Update the price plan', async () => {
                const response = await request.patch(endpoints.updatePricePlan(pricePlanId!), {
                    headers: authHeaders,
                    data: updatePayload,
                });
                expect(response.status()).toBe(200);

                const body = await response.json();
                expect(body).toMatchObject({
                    remark: 'success',
                    Message: 'Successfully Updated.',
                    'Updated Price Plans Title': updatePayload.title,
                });
                expect(Number(body['Updated Price Plans ID'])).toBe(pricePlanId);

                LoggerHelper.logInfo(`Price plan updated. ID: ${pricePlanId}`);
            });

            await test.step('Verify the update was persisted', async () => {
                const response = await request.get(endpoints.getPricePlan(pricePlanId!), {
                    headers: authHeaders,
                });
                expect(response.status()).toBe(200);

                const body = await response.json();
                expect(body.remark).toBe('success');
                expect(body.data).toMatchObject({


                    discount: updatePayload.discount,
                    capacity: updatePayload.capacity,
                    webinar_id: updatePayload.webinar_id,
                });
                expect(body.data.translations[0].title).toBe(updatePayload.title);
            });

            await test.step('Delete the price plan', async () => {
                const response = await request.delete(endpoints.deletePricePlan(pricePlanId!), {
                    headers: authHeaders,
                });
                expect(response.status()).toBe(200);

                const body = await response.json();
                expect(body).toMatchObject({
                    remark: 'success',
                    Message: 'Successfully Deleted.',
                });
                isDeleted = true;
                expect(Number(body['Deleted Price Plan Id'])).toBe(pricePlanId);

                LoggerHelper.logInfo(`Price plan deleted. ID: ${pricePlanId}`);
            });

            await test.step('Verify the price plan no longer exists', async () => {
                const response = await request.get(endpoints.getPricePlan(pricePlanId!), {
                    headers: authHeaders,
                });
                // API bulunamayan kayıt için 404 yerine 203 dönüyor
                expect(response.status()).toBe(203);

                const body = await response.json();
                expect(body.remark).toBe('failed');
                expect(body.data.message).toBe('There is not ticket for this id.');
            });
        } finally {
            // Test yarıda kalırsa oluşturulan kayıt ortamda bırakılmaz
            if (pricePlanId && !isDeleted) {
                await request.delete(endpoints.deletePricePlan(pricePlanId), {
                    headers: authHeaders!,
                });
            }
        }
    });
});