import {test, expect} from '@playwright/test';
import {GET, nonAuth} from "../../utils/CoursesUtils";


test('US001TC03_AFIN_get.spec.ts', async ({request}) => {

    // get sorgusu

    const coursesResponse = await GET(request, nonAuth, 'api/courses');
    expect(coursesResponse.status()).toBe(401);

    const responseBody = await coursesResponse.json();
    console.log(responseBody);

    expect(responseBody.message).toBe('Unauthenticated.');

    console.log('Negative test dogrulamalari gecti ');

})