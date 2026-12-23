@Courses
Feature: CRUD dongusu

  @zzz_C_R_U_D_
  Scenario: CRUD
    * Courses kullanicisi "admin" token ile baseURL olusturur
    * Courses kullanicisi "True Create Course" ile POST body hazirlar
    * Courses kullanicisi "api/addCourse" path parametrelerini olusturur
    * Courses kullanicisi "POST" sorgusu gonderir
    * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
    * donen status code 200 olmalidir
    * response body icindeki "remark" degeri "success" olmalidir
    * response body icindeki "Message" degeri "Successfully Added." olmalidir
    * Courses kullanicisi "Added Course ID" degerini consola yazdirir
    * Courses kullanicisi "api/course/addedID" path parametrelerini olusturur
    * Courses kullanicisi "GET" sorgusu gonderir
    * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
    * donen status code 200 olmalidir
    * response body icindeki "remark" degeri "success" olmalidir
    * Courses kullanicisi "addedID" degeri ile responseBody icindeki "data.id" degerlerinin esit oldugunu dogrular
    * Courses kullanicisi "True Update Course" ile POST body hazirlar
    * Courses kullanicisi "api/updateCourse/addedID" path parametrelerini olusturur
    * Courses kullanicisi "PATCH" sorgusu gonderir
    * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
    * donen status code 200 olmalidir
    * response body icindeki "remark" degeri "success" olmalidir
    * response body icindeki "Message" degeri "Successfully Updated." olmalidir
    * Courses kullanicisi "Updated Course ID" degerini consola yazdirir
    * Courses kullanicisi "addedID" degeri ile responseBody icindeki "Updated Course ID" degerlerinin esit oldugunu dogrular
    * Courses kullanicisi "api/course/updatedID" path parametrelerini olusturur
    * Courses kullanicisi "GET" sorgusu gonderir
    * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
    * donen status code 200 olmalidir
    * response body icindeki "remark" degeri "success" olmalidir
    * Courses kullanicisi "updatedID" degeri ile responseBody icindeki "data.id" degerlerinin esit oldugunu dogrular
    * Courses kullanicisi "teacher_id" degerinin 870 oldugunu dogrular
    * Courses kullanicisi "type" bilgisinin "course" oldugunu dogrular
    * Courses kullanicisi "category_id" bilgisinin null oldugunu dogrular
    * Courses kullanicisi "price" degerinin 100 oldugunu dogrular
    * Courses kullanicisi "capacity" degerinin 50 oldugunu dogrular
    * Courses kullanicisi "translations[0].title" bilgisinin "Matematik,Fizik,Kimya" oldugunu dogrular
    * Courses kullanicisi "translations[0].description" bilgisinin "desc" oldugunu dogrular
    * Courses kullanicisi "api/deleteCourse/addedID" path parametrelerini olusturur
    * Courses kullanicisi "DELETE" sorgusu gonderir
    * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
    * donen status code 200 olmalidir
    * response body icindeki "remark" degeri "success" olmalidir
    * response body icindeki "Message" degeri "Successfully Deleted." olmalidir
    * Courses kullanicisi "Deleted Course ID" degerini consola yazdirir
    * Courses kullanicisi "addedID" degeri ile responseBody icindeki "Deleted Course ID" degerlerinin esit oldugunu dogrular
    * Courses kullanicisi "api/course/addedID" path parametrelerini olusturur
    * Courses kullanicisi "GET" sorgusu gonderir
    * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
    * donen status code 203 olmalidir
    * response body icindeki "remark" degeri "failed" olmalidir
    * response body icindeki "data.message" degeri "There is not course for this id." olmalidir
