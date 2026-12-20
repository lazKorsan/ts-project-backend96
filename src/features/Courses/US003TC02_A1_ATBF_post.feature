@Courses
Feature: Bir yönetici olarak API bağlantısı üzerinden yeni bir course kaydı olusturabilmek istiyorum.

  @US003TC02_ATBF_post
  Scenario: Negative --> POST [ADMIN=TRUE],[BODY=FALSE],[SUB_id=FALSE]
    * Courses kullanicisi "admin" token ile baseURL olusturur
    * Courses kullanicisi "Create Course Non ID" ile POST body hazirlar
    * Courses kullanicisi "api/addCourse" path parametrelerini olusturur
    * Courses kullanicisi "POST" sorgusu gonderir
    * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
    * donen status code 422 olmalidir
    * response body icindeki "message" degeri "The teacher id field is required." olmalidir
    * response body icindeki "errors.teacher_id[0]" degeri "The teacher id field is required." olmalidir