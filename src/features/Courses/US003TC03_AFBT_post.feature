@Courses
Feature: Bir yönetici olarak API bağlantısı üzerinden yeni bir course kaydı olusturabilmek istiyorum.

  @US003TC03_AFBT_post
  Scenario: Negative --> Post [ADMIN=FALSE],[BODY=TRUE],[SUB_id=TRUE]
    * Courses kullanicisi "invalid" token ile baseURL olusturur
    * Courses kullanicisi "True Create Course" ile POST body hazirlar
    * Courses kullanicisi "api/addCourse" path parametrelerini olusturur
    * Courses kullanicisi "POST" sorgusu gonderir
    * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
    * donen status code 401 olmalidir
    * response body icindeki "message" degeri "Unauthenticated." olmalidir
