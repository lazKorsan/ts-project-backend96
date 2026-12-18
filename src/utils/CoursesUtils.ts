import {Config} from "../../Config";
import {APIRequestContext} from "@playwright/test";


// tokenType admin
export const auth = {
    'Content-Type': Config.contentType,
    'Accept': Config.accept,
    'x-api-key': Config.apiKey,
    'Authorization': Config.auth
};
// tokenType invalid
export const nonAuth={
    'Content-Type': Config.contentType,
    'Accept': Config.accept,
    'x-api-key': Config.apiKey,
};
// api/courses  yada api/course/dinamikID
export async function GET(request: APIRequestContext, tokenType:Record<string, string>, endPoint:string) {

    const Response = await request.get(`${Config.baseURL}/${endPoint}`, {
        headers: tokenType,
    });

    return Response;

}