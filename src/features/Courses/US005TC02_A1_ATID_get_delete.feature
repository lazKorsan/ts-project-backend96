@Courses
  Feature: Bir yönetici olarak API baglantisi üzerinden belirtilen id numarasına sahip course bilgilerini silebilmek istiyorum.
    @US005TC02_ATID_get_delete
    Scenario: Negative --> get, DELETE [ADMIN=TRUE],[ID=nonExistingID]
      * Courses kullanicisi "admin" token ile baseURL olusturur
      * Courses kullanicisi "api/courses" path parametrelerini olusturur
      * Courses kullanicisi "GET" sorgusu gonderir
      * Courses kullanicisi "AddedCourseID.webinars.id" jsonPath degeri ile nonExistingID degerini consola yazdirir
      * Courses kullanicisi "api/deleteCourse/nonExistingID" path parametrelerini olusturur
      * Courses kullanicisi "DELETE" sorgusu gonderir
      * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
      * donen status code 203 olmalidir
      * response body icindeki "remark" degeri "failed" olmalidir
      * response body icindeki "data.message" degeri "There is not course for this id." olmalidir


