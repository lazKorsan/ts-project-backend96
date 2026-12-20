import {test, expect} from '@playwright/test';
import {auth, DELETE, GET, PATCH, POST, trueCreateCourse, trueUpdateCourse} from "../../utils/CoursesUtils";


test('Courses Modul Crud dongusu', async ({request}) => {

    // POST<==> GET
    // PATCH<==>GET
    // DELETE<==>GET
    // ADIM 1 POST
    let response = await POST(request, auth, 'api/addCourse', trueCreateCourse );
    expect(response.status()).toBe(200);

    let responseBody = await response.json();
    console.log(responseBody);

    expect(responseBody.remark).toBe('success');
    expect(responseBody.Message).toBe('Successfully Added.');
    const addedID= responseBody['Added Course ID'];
    console.log(addedID);

    // ADIM 2 POST isleminin GET sorgusu ile dogrulanmasi
    response = await GET(request, auth, `api/course/${addedID}`);
    expect(response.status()).toBe(200);

    responseBody= await response.json();
    console.log(responseBody);

    const getID= responseBody.data.id;
    console.log(getID);
    // ID dogrulamsi
    expect(getID).toBe(addedID);


    // degerlerin dogrulanmasi
    expect(responseBody.data.capacity).toBe(trueCreateCourse.capacity);
    expect(responseBody.data.price).toBe((trueCreateCourse.price));

    console.log(`Uretilen ID degeri ${addedID} ile get sorgusundan donen ID ${getID} degerleri bir birine esit `);


    // ADIM3 PATCH İSLEMİ

    response = await PATCH(request, auth, `api/updateCourse/${addedID}`, trueUpdateCourse );
    expect(response.status()).toBe(200);
    responseBody= await response.json();
    console.log(responseBody);

    expect(responseBody.remark).toBe('success');
    expect(responseBody.Message).toBe('Successfully Updated.');

    const updatedID= responseBody['Updated Course ID'];
    console.log(updatedID);

    expect(updatedID).toBe(addedID);
    console.log(`Uretilen ID ${addedID} degeri ile guncellenene ID ${updatedID} degerleri esittir`);

    // ADIM4 gunceleme isleminin dogrulanmasi GET sorgusu
    response = await GET(request, auth, `api/course/${addedID}` );
    expect(response.status()).toBe(200);
    responseBody= await response.json();
    console.log(responseBody);

    expect(responseBody.data.id).toBe(addedID);

    console.log(`Uretilen ID degeri ${addedID} ile guncellenen ID ${responseBody.data.id} degerleri esittir`);

    expect(responseBody.data.capacity).toBe(trueUpdateCourse.capacity);
    expect(responseBody.data.price).toBe((trueUpdateCourse.price));

    // ADIM 5 delete istegi gonderilemesi
    response = await DELETE(request, auth, `api/deleteCourse/${addedID}` );
    expect(response.status()).toBe(200);
    responseBody= await response.json();
    console.log(responseBody);

    expect(responseBody.remark).toBe('success');
    expect(responseBody.Message).toBe('Successfully Deleted.');

    const deletedID= Number(responseBody['Deleted Course ID']);
    console.log(deletedID);
    expect(deletedID).toBe(addedID);
    console.log(`Uretilen ID degeri ${addedID} ile silinen ID degeri ${deletedID} degerleri esittir`);

    // ADIM6 silme isleminin dogrulanmasi
    response = await GET(request, auth, `api/course/${addedID}` );
    expect(response.status()).toBe(203);
    responseBody= await response.json();
    console.log(responseBody);

    expect(responseBody.remark).toBe('failed');
    expect(responseBody.data.message).toBe('There is not course for this id.');

    console.log(`Uretilen ıd numrasi ${addedID} degerine silme islemi sonrasi ulasilamadi`);

    const IDs={
        addedID,
        updatedID,
        deletedID,
        getID,
    };
    console.table(IDs);









































})