import {Config} from "../../Config";
import {APIRequestContext, APIResponse, expect} from "@playwright/test";
import {LoggerHelper} from "./LoggerHelper";


// tokenType admin
export const auth = {
    'Content-Type': Config.contentType,
    'Accept': Config.accept,
    'x-api-key': Config.apiKey,
    'Authorization': Config.auth
};

// tokenType invalid
export const nonAuth = {

    'Content-Type': Config.contentType,
    'Accept': Config.accept,
    'x-api-key': Config.apiKey,

};

export const trueCreateCourse = {
    title: 'Fizik,Kimya ve Biyoloji',
    type: 'course',
    slug: 'Sayisal Bilimler',
    start_date: 1625081400,
    duration: 60,
    capacity: 5,
    price: 20,
    description: 'desc',
    teacher_id: 870
};

export const trueUpdateCourse = {
    title: 'Matematik,Fizik,Kimya ',
    type: 'course',
    slug: 'Fen Bilimleri',
    start_date: 1625081400,
    duration: 90,
    capacity: 50,
    price: 100,
    description: 'desc',
    teacher_id: 870
};

export const createCourseNonID = {
    title: 'Fizik,Kimya ve Biyoloji',
    type: 'course',
    slug: 'Sayisal Bilimler',
    start_date: 1625081400,
    duration: 60,
    capacity: 5,
    price: 20,
    description: 'desc'

};

export const nonBodyPost = {}


export async function GET(request: APIRequestContext, tokenType: Record<string, string>, endPoint: string): Promise<APIResponse<any>> {

    return await request.get(`${Config.baseURL}/${endPoint}`, {
        headers: tokenType
    });

}

export async function POST(
    request: APIRequestContext, tokenType: Record<string, string>, endPoint: string, createBody: {}): Promise<APIResponse<any>> {

    return await request.post(`${Config.baseURL}/${endPoint}`, {
        headers: tokenType,
        data: createBody
    });
}

export async function PATCH(request: APIRequestContext, tokenType: Record<string, string>, endPoint: string, updateBody: {}): Promise<APIResponse<any>> {

    return await request.patch(`${Config.baseURL}/${endPoint}`, {
        headers: tokenType,
        data: updateBody
    });

}

export async function DELETE(request: APIRequestContext, tokenType: Record<string, string>, endPoint: string): Promise<APIResponse<any>> {

    return await request.delete(`${Config.baseURL}/${endPoint}`, {

        headers: tokenType
    });




}





























export async function verifyStatusCode(
    response: APIResponse,
    expectedStatusCode: number
): Promise<void> {
    expect(response.status(), `Beklenen status code ${expectedStatusCode}, ancak gelen: ${response.status()}`).toBe(expectedStatusCode);

    LoggerHelper.logInfo(`Status code doğrulaması başarılı: ${expectedStatusCode}`);
}






























