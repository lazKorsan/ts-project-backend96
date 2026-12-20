@Courses
Feature: Bir yönetici olarak API baglantisi üzerinden belirtilen id numarasına sahip course'in bilgilerini güncelleyebilmek istiyorum.

  @US004TC03_ATBTIF_get_patch
  Scenario: Negative --> get, PATCH [ADMIN=TRUE],[BODY=TRUE],[ID=FALSE]
    * Courses kullanicisi "admin" token ile baseURL olusturur
    * Courses kullanicisi "api/courses" path parametrelerini olusturur
    * Courses kullanicisi "GET" sorgusu gonderir
    * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
    * donen status code 200 olmalidir
    * response body icindeki "remark" degeri "success" olmalidir
    * Courses kullanicisi "AddedCourseID.webinars.id" jsonPath degeri ile nonExistingID degerini consola yazdirir
    * Courses kullanicisi "True Update Course" ile POST body hazirlar
    * Courses kullanicisi "api/updateCourse/nonExistingID" path parametrelerini olusturur
    * Courses kullanicisi "PATCH" sorgusu gonderir
    * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
    * response body icindeki "remark" degeri "failed" olmalidir
    * response body icindeki "data.message" degeri "There is not course for this id." olmalidir