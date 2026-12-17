import {expect, test} from "@playwright/test";
import {GET, getAdminToken} from "./AdminToken.spec";

test('US011TC02ATIN_get --> DataParcing"', async ({request}) => {

    const auth = await getAdminToken(request);

    const priceModul = await GET(request, auth, 'api/pricePlans');


    const body = await priceModul.json();


    const idList = body.data.map((item: any) => item.id);


    const idSayisi = idList.length;
    console.log(idSayisi);

    const randomINDEX = Math.floor(Math.random() * idList.length);


    const selectedID = idList[randomINDEX];
    console.log(selectedID);

    console.log(`Secilen ID degeri ${selectedID}`);


    // ikinci get singlePrice
    const singlePrice= await GET(request, auth, `api/pricePlan/${selectedID}`);
    expect(singlePrice).toBeTruthy();
    expect(singlePrice.status()).toBe(200);

    const singelPirceBody= await singlePrice.json();
    //console.log(singelPirceBody);

    // alan var mı yok mu ?
    expect(singelPirceBody.data).toHaveProperty('id');
    expect(singelPirceBody.data).toHaveProperty('creator_id');
    expect(singelPirceBody.data).toHaveProperty('webinar_id');
    expect(singelPirceBody.data).toHaveProperty('capacity');
    expect(singelPirceBody.data).toHaveProperty('translations');

    expect(singelPirceBody.data.translations[0]).toHaveProperty('locale');

    console.log('Alan Kontrol testleri gecti');


    // todo Onemli dinamik testlerin ilk ayağı
    const returnedID=singelPirceBody.data.id;
    console.log(`Get sorgusundan donen ID degeri : ${returnedID}`);


    expect(returnedID).toBe(selectedID);

    console.log(`Secilen id degeri  ${selectedID} ile Get sorgusundan donen ID degeri ${returnedID} esittir`);














})