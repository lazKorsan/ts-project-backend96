import {test, expect} from '@playwright/test';
import {DELETE, nonAuth} from "../../utils/CoursesUtils";


test('US005TC03_AFIT_delete.spec.ts --> statusCode= 401, message= ... oldugu dogrulanmali', async ({request}) => {

    const deleteResponse = await DELETE(request, nonAuth, 'api/deleteCourse/1');
    expect(deleteResponse.status()).toBe(401);
    const deleteBody= await deleteResponse.json();
    console.log(deleteBody);

    expect(deleteBody.message).toBe('Unauthenticated.');
})