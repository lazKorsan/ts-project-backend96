import {test, expect} from "@playwright/test";
import {GET, getAdminToken} from "./AdminToken.spec";

test('US012TC01_ATIN_get_get --> statusCode=\t200\t ;remark=\t"success"\t\n"', async ({request}) => {

    const auth = await getAdminToken(request);

    const priceModul = await GET(request, auth, 'api/pricePlans');

    // yanıtı json formatına donusturelim
    const body = await priceModul.json();


    const idList = body.data.map((item: any) => item.id);


    const minID = Math.min(...idList);
    console.log(minID);
    console.log(`PircePlans modul mevcut en kucuk ID degeri : ${minID}`);

    const singlePrice= await GET(request, auth, `api/pricePlan/${minID}`);
    expect(singlePrice.status()).toBe(200);

    const priceBody = await singlePrice.json();
    console.log(priceBody);

    // key value dogrulamalari
    expect(priceBody.data.id).toBe(28);
    const getID: number =priceBody.data.id;
    expect(priceBody.data.bundle_id).toBe(null);
    expect(priceBody.data.translations[0].locale).toBe('en');

    console.log('Dogrulama adimlari gecti');


    // todo
    expect(priceBody.data.id).toBe(minID);
    console.log(`Get sorgusundan donen ID degeri ${getID} ile ${minID} degerleri esittir `);




})