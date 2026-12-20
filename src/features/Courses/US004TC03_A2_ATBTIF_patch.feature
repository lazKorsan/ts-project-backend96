@Courses
Feature: Bir yönetici olarak API baglantisi üzerinden belirtilen id numarasına sahip course'in bilgilerini güncelleyebilmek istiyorum.

  @US004TC03_A2_ATBTIF_patch
  Scenario: Negative --> Patch [ADMIN=TRUE],[BODY=TRUE],[ID=FALSE]
    * Courses kullanicisi "admin" token ile baseURL olusturur
    * Courses kullanicisi "True Update Course" ile POST body hazirlar
    * Courses kullanicisi "api/updateCourse/" path parametrelerini olusturur
    * Courses kullanicisi "PATCH" sorgusu gonderir
    * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
    * donen status code 203 olmalidir
    * response body icindeki "remark" degeri "failed" olmalidir
    * response body icindeki "data.message" degeri "No id" olmalidir