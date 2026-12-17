// PriceUtils.ts
import {expect} from 'playwright/test'
import {Config} from "../../Config";
import {APIRequestContext, APIResponse} from "@playwright/test";

let cachedAdminToken: string | null = null;

export async function getAdminToken(
    request: APIRequestContext,
    forceRefresh: boolean = false
): Promise<string> {
    if (cachedAdminToken && !forceRefresh) {
        return cachedAdminToken;
    }

    const tokenRequest = await request.post(`${Config.baseURL}/api/token`, {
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
    cachedAdminToken = `Bearer ${token}`;
    return cachedAdminToken;
}

export function clearAdminToken(): void {
    cachedAdminToken = null;
}

export async function GET(
    request: APIRequestContext,
    authorization: string,
    endPoint: string,
    expectedStatus: number = 200
): Promise<APIResponse> {
    const cleanEndpoint = endPoint.replace(/^\/+/, '');

    const response = await request.get(`${Config.baseURL}/${cleanEndpoint}`, {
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