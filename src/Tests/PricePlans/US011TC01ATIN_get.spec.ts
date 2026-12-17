import {test, expect} from '@playwright/test';
import {GET, getAdminToken} from "./AdminToken.spec";


test('US011TC01ATIN_get --> statusCode=200 ;remark="success"', async ({request}) => {

    const auth = await getAdminToken(request);

    const priceModul = await GET(request, auth, 'api/pricePlans');

    expect(priceModul.status()).toBe(200);
    console.log('StatusCode 200');

    // yanıtı json formatına donusturelim
    const body = await priceModul.json();
    //console.log(body);

    // remark
    expect(body.remark).toBe('success');
    console.log('Reamrk bilgisi success');


})

test('US011TC01ATIN_get --> DataParcing"', async ({request}) => {

    const auth = await getAdminToken(request);

    const priceModul = await GET(request, auth, 'api/pricePlans');

    // yanıtı json formatına donusturelim
    const body = await priceModul.json();


    const idList = body.data.map((item: any) => item.id);


    const minID = Math.min(...idList);
    console.log(minID);
    console.log(`PircePlans modul mevcut en kucuk ID degeri : ${minID}`)

    const maxID = Math.max(...idList);
    console.log(`PircePlans modul mevcut en buyuk ID degeri : ${maxID}`)


})

test('US011TC02ATIN_get --> DataParcing"', async ({request}) => {

    const auth = await getAdminToken(request);

    const priceModul = await GET(request, auth, 'api/pricePlans');

    // yanıtı json formatına donusturelim
    const body = await priceModul.json();


    const idList = body.data.map((item: any) => item.id);


    const idSayisi = idList.length;
    console.log(idSayisi);

    const randomINDEX = Math.floor(Math.random() * idList.length);
    // console.log(randomINDEX);

    const selectedID = idList[randomINDEX];
    console.log(selectedID);


})
















