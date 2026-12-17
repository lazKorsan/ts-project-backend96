import {test, expect} from '@playwright/test';
import {invalidHeaders} from "../../utils/CoursesUtils";
import {Config} from "../../../Config";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('US002TC04_AFIT_get--> statusCode=401 message= ', async ({request}) => {


   const invalidResponse = await request.get(`${Config.baseURL}/api/course/1`, {
       headers: invalidHeaders
   });
   expect(invalidResponse.status()).toBe(401);
   const invalidBody= await invalidResponse.json();
   console.log(invalidBody);

   expect(invalidBody.message).toBe('Unauthenticated.');

   LoggerHelper.logInfo('Negative test dogrulamalari basarili');
    
    
    
    
});