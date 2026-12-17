
import {expect, test} from "@playwright/test";
import {GET, getAdminToken} from "./AdminToken.spec";
import {Config} from "../../../Config";

test('US015TC03_AFIT_get --> statusCode=\t401\t; message=\t "Unauthenticated."\t\n', async ({request}) => {

    // todo token alma adimi
    const auth = await getAdminToken(request);

    // todo pricePlans modulune get istegi attik
    const priceModul = await GET(request, auth, 'api/pricePlans');

    // yanıtı json formatına donusturelim
    const body = await priceModul.json();


    // todo maxID degeri alindi.
    const idList = body.data.map((item: any) => item.id);
    const maxID = Math.max(...idList);
    console.log(`PircePlans modul mevcut en buyuk ID degeri : ${maxID}`)

    // todo maxID degerine Delete istegi gonderilmesi

    const deletePrice = await request.delete(`${Config.baseURL}/api/deletePricePlan/${maxID}`,
        {
            headers: {
                'Accept': 'application/json',
                'x-api-key': Config.apiKey,

            }
        });

    // todo delete islemi basarili mi
    expect(deletePrice.status()).toBe(401);

    // todo yanitin json formatina dondururlmesi
    const deleteBody = await deletePrice.json();
    console.log(deleteBody);

    // message dogrulanamsi
    expect(deleteBody.message).toBe('Unauthenticated.');
    console.log('Negative test dogrulamalari basarili');




})