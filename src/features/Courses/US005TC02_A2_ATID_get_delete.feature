@Courses
Feature: Bir yönetici olarak API baglantisi üzerinden belirtilen id numarasına sahip course bilgilerini silebilmek istiyorum.

  @US005TC02_A2_ATID_get_delete
  Scenario: Negative --> DELETE [ADMIN=TRUE],[ID=FALSE]
    * Courses kullanicisi "admin" token ile baseURL olusturur
    * Courses kullanicisi "api/deleteCourse/" path parametrelerini olusturur
    * Courses kullanicisi "DELETE" sorgusu gonderir
    * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
    * donen status code 203 olmalidir
    * response body icindeki "remark" degeri "failed" olmalidir
    * response body icindeki "data.message" degeri "No id" olmalidir