import {test, expect} from '@playwright/test';
import {Config} from "../../../Config";
import { getAdminToken } from "../../utils/PriceUtils.spec";



test('Crud3', async ({request}) => {

    const urlToken = `${Config.baseURL}/api/token`;
    const urlAllPrice = `${Config.baseURL}/api/pricePlans`;
    const urlSinglePrice = `${Config.baseURL}/api/pricePlan`;
    const urlPostPrice = `${Config.baseURL}/api/addPricePlan`;
    const urlUpdatePrice = `${Config.baseURL}/api/updatePricePlan`;
    const urlDeletePrice = `${Config.baseURL}/api/deletePricePlan`;


    const tokenRequest= await request.post(urlToken,{
        headers:{
            'Accept': Config.accept,
            'Content-type': Config.contentType,
            'x-api-key': Config.apiKey,
        },
        data:{
            'email': Config.adminEmail,
            'password': Config.adminPassword,
        }
    });
    expect(tokenRequest.status()).toBe(200);



})