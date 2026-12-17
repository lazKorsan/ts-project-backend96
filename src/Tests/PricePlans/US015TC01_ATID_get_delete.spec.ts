import {expect, test} from "@playwright/test";
import {GET, getAdminToken} from "./AdminToken.spec";
import {Config} from "../../../Config";

test('US015TC01_ATID_get_delete --> statusCode=\t200\t ;remark=\t"success"\t;Message\t"Successfully Deleted. "\n"', async ({request}) => {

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
                'Authorization': auth
            }
        });

    // todo delete islemi basarili mi
    expect(deletePrice.status()).toBe(200);

    // todo yanitin json formatina dondururlmesi
    const deleteBody = await deletePrice.json();
    console.log(deleteBody);

    // todo dogrulama adimlari
    expect(deleteBody.remark).toBe('success');
    expect(deleteBody.Message).toBe('Successfully Deleted.');

    // todo silme islemi basirili mi
    console.log('Delete islemi basirili');

    // todo silinen ID degerinin consola yazdirilmasi
    const deletedPricePlansID = 'Deleted Price Plan Id';

    // @ts-ignore
    const deletedID = Number(deleteBody[deletedPricePlansID]);
    console.log(deletedID)

    // todo istek gonderilen maxID ile silinen deletedId degerleri esit mi
    expect(deletedID).toBe(maxID);
    console.log(`Get isteginden donen ID degeri ${maxID} degeri ile silinen id ${deletedID} degerleri esit `);


})