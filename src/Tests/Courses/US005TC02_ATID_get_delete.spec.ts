import {test, expect} from '@playwright/test';
import {auth, DELETE, GET} from "../../utils/CoursesUtils";


test('US005TC02_ATID_get_delete.spec.ts statusCode=203, remark="failed" message= ... oldugu dogrulanmali', async ({request}) => {

    // dinamik id uretmek için GET sorgusu yapilir
    // delete istegi gonderilir,,

    // GET sorgusu
    const getResponse = await GET(request, auth, 'api/courses');
    expect(getResponse.status()).toBe(200);

    const getBody=await getResponse.json();
    console.log(getBody);

    const idList = getBody.AddedCourseID.webinars.map( (item : any) => item.id);

    const maxID = Math.max(...idList);
    console.log(maxID);

    const nonExisthingID=maxID+5;

    const deleteResponse = await DELETE(request, auth, `api/deleteCourse/${nonExisthingID}`);
    expect(deleteResponse.status()).toBe(203);

    const deleteBody= await deleteResponse.json();
    console.log(deleteBody);

    expect(deleteBody.remark).toBe('failed');
    expect(deleteBody.data.message).toBe('There is not course for this id.');



})




test('US005TC02_ATID_get_delete.spec.ts_A2 --> statusCode=203, remark="failed" , message= .. oldugu dogrulanmali', async ({request}) => {

    const deleteResponse = await DELETE(request, auth, 'api/deleteCourse');

    expect(deleteResponse.status()).toBe(203);

    const deleteBody= await deleteResponse.json();
    console.log(deleteBody);

    expect(deleteBody.remark).toBe('failed');

    expect(deleteBody.data.message).toBe('No id')

})

































