@Courses
Feature: Bir yönetici olarak API baglantisi üzerinden belirtilen id numarasına sahip course'in bilgilerini güncelleyebilmek istiyorum.

  @US004TC06_ATBTID_post_patch_get
  Scenario: Pozitive --> post,patch, GET [ADMIN=TRUE],[BODY=TRUE],[SUB_id=TRUE]
    * Courses kullanicisi "admin" token ile baseURL olusturur
    * Courses kullanicisi "True Create Course" ile POST body hazirlar
    * Courses kullanicisi "api/addCourse" path parametrelerini olusturur
    * Courses kullanicisi "POST" sorgusu gonderir
    * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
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
    * Courses kullanicisi "Updated Course ID" degerini consola yazdirir
    * Courses kullanicisi "addedID" degeri ile responseBody icindeki "Updated Course ID" degerlerinin esit oldugunu dogrular
    * Courses kullanicisi "api/course/updatedID" path parametrelerini olusturur
    * Courses kullanicisi "GET" sorgusu gonderir
    * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
    * donen status code 200 olmalidir
    * response body icindeki "remark" degeri "success" olmalidir
    * Courses kullanicisi "updatedID" degeri ile responseBody icindeki "data.id" degerlerinin esit oldugunu dogrular
