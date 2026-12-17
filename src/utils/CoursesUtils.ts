import {Config} from "../../Config";


export const authHeaders={
    'Content-Type': Config.contentType,
    'Accept': Config.accept,
    'x-api-key': Config.apiKey,
    'Authorization': Config.auth
};

export   const invalidHeaders={
    'Content-Type': Config.contentType,
    'Accept': Config.accept,
    'x-api-key': Config.apiKey,

};