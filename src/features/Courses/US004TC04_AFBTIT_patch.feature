@Courses
Feature: Bir yönetici olarak API baglantisi üzerinden belirtilen id numarasına sahip course'in bilgilerini güncelleyebilmek istiyorum.

  @US004TC04_AFBTIT_patch
  Scenario: Negative --> Patch [ADMIN=FALSE],[BODY=TRUE],[SUB_id=?]
    * Courses kullanicisi "invalid" token ile baseURL olusturur
    * Courses kullanicisi "True Update Course" ile POST body hazirlar
    * Courses kullanicisi "api/updateCourse/1" path parametrelerini olusturur
    * Courses kullanicisi "PATCH" sorgusu gonderir
    * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
    * donen status code 401 olmalidir
    * response body icindeki "message" degeri "Unauthenticated." olmalidir
