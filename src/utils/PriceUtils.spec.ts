import { APIRequestContext, APIResponse, expect } from '@playwright/test';
import { Config } from '../../Config';

export class PriceUtils {
    private static cachedAdminToken: string | null = null;

    private constructor() {}

    static async getAdminToken(
        request: APIRequestContext,
        forceRefresh: boolean = false
    ): Promise<string> {
        if (this.cachedAdminToken && !forceRefresh) {
            return this.cachedAdminToken;
        }

        const tokenRequest: APIResponse = await request.post(`${Config.baseURL}/api/token`, {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'x-api-key': Config.apiKey,
            },
            data: {
                email: Config.adminEmail,
                password: Config.adminPassword,
            },
        });

        expect(tokenRequest.status(), 'Admin token isteği başarısız oldu').toBe(200);

        const tokenResponse = await tokenRequest.json();
        const token = tokenResponse.data.access_token;
        this.cachedAdminToken = `Bearer ${token}`;

        return this.cachedAdminToken;
    }

    static clearAdminToken(): void {
        this.cachedAdminToken = null;
    }

    static async GET(
        request: APIRequestContext,
        authorization: string,
        endPoint: string,
        expectedStatus: number = 200
    ): Promise<APIResponse> {
        // endPoint '/api/pricePlans' gibi başında slash ile gelirse çift slash oluşmasını önler
        const cleanEndpoint = endPoint.replace(/^\/+/, '');

        const response: APIResponse = await request.get(`${Config.baseURL}/${cleanEndpoint}`, {
            headers: {
                'Accept': 'application/json',
                'x-api-key': Config.apiKey,
                'Authorization': authorization,
            },
        });

        expect(
            response.status(),
            `GET /${cleanEndpoint} isteğinde beklenen status: ${expectedStatus}, gelen: ${response.status()}`
        ).toBe(expectedStatus);

        console.log(`GET /${cleanEndpoint} -> Status code: ${response.status()}`);

        return response;
    }
}