@Courses
Feature: Bir yönetici olarak API baglantisi üzerinden belirtilen id numarasına sahip course'in detaylı bilgilerine erisebilmeliyim.

  @US002TC03_ATID_get_geT
  Scenario: Negative --> get, GET [ADMIN=TRUE],[ID=nonExisthingID]
    * Courses kullanicisi "admin" token ile baseURL olusturur
    * Courses kullanicisi "api/courses" path parametrelerini olusturur
    * Courses kullanicisi "GET" sorgusu gonderir
    * donen status code 200 olmalidir
    * response body icindeki "remark" degeri "success" olmalidir
    * Courses kullanicisi "AddedCourseID.webinars.id" jsonPath degeri ile nonExistingID degerini consola yazdirir
    * Courses kullanicisi "api/course/nonExistingID" path parametrelerini olusturur
    * Courses kullanicisi "GET" sorgusu gonderir
    * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
    * donen status code 203 olmalidir
    * response body icindeki "remark" degeri "failed" olmalidir
    * Courses kullanicisi "message" bilgisinin "There is not course for this id." oldugunu dogrular