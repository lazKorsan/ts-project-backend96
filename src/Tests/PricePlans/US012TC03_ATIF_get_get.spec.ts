import {test, expect} from "@playwright/test";
import {GET, getAdminToken} from "./AdminToken.spec";

test('US012TC03_ATIF_get_get-> statusCode=\t203\t ;remark=\t"failed"\t; message=\t"There is not ticket for this id."\t\t\t\n', async ({request}) => {

    const auth = await getAdminToken(request);

    const priceModul = await GET(request, auth, 'api/pricePlans');

    // yanıtı json formatına donusturelim
    const body = await priceModul.json();


    const idList = body.data.map((item: any) => item.id);

    const maxID = Math.max(...idList);
    console.log(maxID);

    const nonExistingID = maxID + 5;

    const singlePrice = await GET(request, auth, `api/pricePlan/${nonExistingID}`);
    expect(singlePrice.status()).toBe(203);

    const singleBody = await singlePrice.json();
    console.log(singleBody);

    // dogrulama adimlari
    expect(singleBody.remark).toBe('failed');
    expect(singleBody.data.message).toBe('There is not ticket for this id.');

    console.log('Dogrulama adimlari gecti');


})

test('US012TC03_A2_ATIF_get_get-> statusCode=\t203\t ;remark=\t"failed"\t; message=\t"There is not ticket for this id."\t\t\t\n', async ({request}) => {

    const auth = await getAdminToken(request);



    const singlePrice = await GET(request, auth, `api/pricePlan/`);
    expect(singlePrice.status()).toBe(203);

    const singleBody = await singlePrice.json();
    console.log(singleBody);

    // dogrulama adimlari
    expect(singleBody.remark).toBe('failed');
    expect(singleBody.data.message).toBe('No id');

    console.log('Dogrulama adimlari gecti');


})