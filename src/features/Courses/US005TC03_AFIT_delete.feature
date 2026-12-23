@Courses
Feature: Bir yönetici olarak API baglantisi üzerinden belirtilen id numarasına sahip course bilgilerini silebilmek istiyorum.

  @US005TC03_AFIT_delete
  Scenario: Negative --> DELETE [ADMIN=FALSE],[ID=?]
    * Courses kullanicisi "invalid" token ile baseURL olusturur
    * Courses kullanicisi "api/deleteCourse/1" path parametrelerini olusturur
    * Courses kullanicisi "DELETE" sorgusu gonderir
    * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
    * donen status code 401 olmalidir
    * response body icindeki "message" degeri "Unauthenticated." olmalidir
