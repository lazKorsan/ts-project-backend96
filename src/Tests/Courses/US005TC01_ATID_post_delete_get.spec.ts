import {test, expect} from '@playwright/test';
import {auth, GET, POST, trueCreateCourse} from "../../utils/CoursesUtils";


test('US005TC01_ATID_post_delete_get.spec.ts --> statusCode=200, remark="success, Message= ....  oldugu dogrulanmali', async ({request}) => {


    // POST<==> GET
    // DELETE<==>GET

    //ADIM1 POST
    const postResponse = await POST(request, auth, 'api/addCourse', trueCreateCourse);
    expect(postResponse.status()).toBe(200);

    const postBody= await postResponse.json();
    console.log(postBody);

    const addedID= postBody['Added Course ID'];
    //console.log(` Uretilen ID degeri ${addedID}`);

    // ADIM2 uretilen ID nin dogrulanmasi

    const getResponse = await GET(request, auth, `api/course/${addedID}`);
    expect(getResponse.status()).toBe(200);

    const getBody= await getResponse.json();
    console.log(getBody);

    const createCourseID= getBody.data.id;

    // dogrulama adimi
    expect(createCourseID).toBe(addedID);

    //console.log(` Uretilen ID degeri ${addedID} ile get den donen ID ${createCourseID} degerleri esittir`);

    // ADIM3 delete islemi
    const deleteResponse = await request.delete(`api/deleteCourse/${addedID}`,{
        headers: auth
    });
    expect(deleteResponse.status()).toBe(200);

    const deleteBody= await deleteResponse.json();
    console.log(deleteBody);

    const deletedID= Number(deleteBody['Deleted Course ID']);
    console.log(deletedID);

    expect(deletedID).toBe((addedID));

    console.log(`Uretilen ID degeri ${addedID} ile silinen ID degeri ${deletedID} biribirine esittir`);


    // ADIM 4 Silme isleminin dogrulanmasi

    const verifyDeleteResponse = await GET(request, auth, `api/course/${addedID}`);
    expect(verifyDeleteResponse.status()).toBe(203);

    const verifyGetBody= await verifyDeleteResponse.json();
    console.log(verifyGetBody);

    console.log(`Uretilen ID degerine ${addedID} get sorgusu ile ulasilamadi`);

    const IDs={
        addedID,
        createCourseID,
        deletedID
    };

    console.table(IDs);



























})