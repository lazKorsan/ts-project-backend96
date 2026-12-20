@Courses
Feature: Bir yönetici olarak API bağlantısı üzerinden yeni bir course kaydı olusturabilmek istiyorum.

  @US003TC02_A2_ATBF_post
  Scenario: Negative --> POST [ADMIN=TRUE],[BODY=FALSE]
    * Courses kullanicisi "admin" token ile baseURL olusturur
    * Courses kullanicisi "Non Body Post" ile POST body hazirlar
    * Courses kullanicisi "api/addCourse" path parametrelerini olusturur
    * Courses kullanicisi "POST" sorgusu gonderir
    * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
    * donen status code 422 olmalidir
    * response body icindeki "message" degeri "The teacher id field is required. (and 2 more errors)" olmalidir
    * response body icindeki "errors.teacher_id[0]" degeri "The teacher id field is required." olmalidir
    * response body icindeki "errors.type[0]" degeri "The type field is required." olmalidir
    * response body icindeki "errors.title[0]" degeri "The title field is required." olmalidir