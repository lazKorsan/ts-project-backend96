@Courses
Feature: Bir yönetici olarak API bağlantısı üzerinden courses'e erişebilmek istiyorum.

  @US001_ATIN_get
  Scenario: Pozitive --> GET [ADMIN=TRUE], [ID=NONE]
    * Courses kullanicisi "admin" token ile baseURL olusturur
    * Courses kullanicisi "api/courses" path parametrelerini olusturur
    * Courses kullanicisi "GET" sorgusu gonderir
    * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
    * donen status code 200 olmalidir
    * response body icindeki "remark" degeri "success" olmalidir
    * Courses kullanicisi "AddedCourseID.webinars.id" jsonPath degeri ile idList consola yazdirir
    * Courses kullanicisi "AddedCourseID.webinars.id" jsonPath degeri ile maxID degerini consola yazdirir
    * Courses kullanicisi "AddedCourseID.webinars.id" jsonPath degeri ile minID degerini consola yazdirir
    * Courses kullanicisi "AddedCourseID.webinars.id" jsonPath degeri ile nonExistingID degerini consola yazdirir
    * Courses kullanicisi "AddedCourseID.webinars.id" jsonPath degeri ile randomID degerini consola yazdirir
    * Courses kullanicisi scope da kullanacagi "maxID"; "minID"; "nonExistingID" ve "randomID" degerlerini consola yazdirir
