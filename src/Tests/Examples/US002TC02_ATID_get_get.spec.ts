import {test, expect} from '@playwright/test';
import {auth, GET} from "../../utils/CoursesUtils";


test('US002TC02_ATID_get_get.spec.ts --> alan var mı kontrolu', async ({request}) => {


    // alllCourses Get   randomID
    const getCursesResponse = await GET(
        request,
        auth,
        'api/courses'
    );
    expect(getCursesResponse.status()).toBe(200);

    const coursesBody= await getCursesResponse.json();
    //console.log(coursesBody);

    const idList= coursesBody.AddedCourseID.webinars.map((item:any) => item.id);
    console.log(idList);

    const idCount = idList.length;
    console.log(idCount);

    const randomINDEX= Math.floor(Math.random() * idCount);
    const randomID= idList[randomINDEX];
    console.log(randomID);

    // randomID degerine GET istegi atilmasi

    const singleResponse = await GET(
        request,
        auth,
        `api/course/${randomID}`
    );
    expect(singleResponse.status()).toBe(200);

    const singleBody = await singleResponse.json();
    console.log(singleBody);

    const returnedID= singleBody.data.id;
    console.log(returnedID);

    expect(returnedID).toBe(randomID);
    console.log(` randomID ${randomID} degeri ile ${returnedID} degerleri esittir `);

    // alan var mı kontrolu
    expect(singleBody.data).toHaveProperty('teacher_id');
    expect(singleBody.data).toHaveProperty('creator_id');
    expect(singleBody.data).toHaveProperty('slug');

    // translations
    expect(singleBody.data.translations[0]).toHaveProperty('locale');

    console.log('Alan dogrulama testleri gecti');





    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    




})