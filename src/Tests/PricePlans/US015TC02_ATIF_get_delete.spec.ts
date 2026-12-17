import {test, expect} from "@playwright/test";
import {GET, getAdminToken} from "./AdminToken.spec";
import {Config} from "../../../Config";

test('US015TC02_ATIF_get_delete --> statusCode=\t203\t ;remark=\t"failed"\t; message=\t "There is not ticket for this id."\n"', async ({request}) => {

    const auth = await getAdminToken(request);

    const priceModul = await GET(request, auth, 'api/pricePlans');

    // yanıtı json formatına donusturelim
    const body = await priceModul.json();


    const idList = body.data.map((item: any) => item.id);
    const maxID = Math.max(...idList);
    console.log(`PircePlans modul mevcut en buyuk ID degeri : ${maxID}`);

    const nonExisitingID = maxID + 5;

    // todo maxID degerine Delete istegi gonderilmesi

    const deletePrice = await request.delete(`${Config.baseURL}/api/deletePricePlan/${nonExisitingID}`,
        {
            headers: {
                'Accept': 'application/json',
                'x-api-key': Config.apiKey,
                'Authorization': auth
            }
        });

    // todo delete islemi basarili mi
    expect(deletePrice.status()).toBe(203);

    // todo yanitin json formatina dondururlmesi
    const deleteBody = await deletePrice.json();
    console.log(deleteBody);

    // todo dogrulama aidmlari
    expect(deleteBody.remark).toBe('failed');
    expect(deleteBody.data.message).toBe('There is not ticket for this id.');
    console.log('Negative test dogrulamalari basarili');


})
test('US015TC02__A2 ATIF_get_delete --> statusCode=\t203\t ;remark=\t"failed"\t; message=\t \'No id\'"\n"', async ({request}) => {

    const auth = await getAdminToken(request);



    // todo maxID degerine Delete istegi gonderilmesi

    const deletePrice = await request.delete(`${Config.baseURL}/api/deletePricePlan/`,
        {
            headers: {
                'Accept': 'application/json',
                'x-api-key': Config.apiKey,
                'Authorization': auth
            }
        });

    // todo delete islemi basarili mi
    expect(deletePrice.status()).toBe(203);

    // todo yanitin json formatina dondururlmesi
    const deleteBody = await deletePrice.json();
    console.log(deleteBody);

    // todo dogrulama aidmlari
    expect(deleteBody.remark).toBe('failed');
    expect(deleteBody.data.message).toBe('No id');
    console.log('Negative test dogrulamalari basarili');


})