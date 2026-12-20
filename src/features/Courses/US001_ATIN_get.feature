@Courses
Feature: Bir yönetici olarak API bağlantısı üzerinden courses'e erişebilmek istiyorum.

  @US001_ATIN_get
  Scenario: Pozitive --> GET [ADMIN=TRUE], [ID=NONE]
    Given Courses kullanicisi "admin" token ile baseURL olusturur
    And Courses kullanicisi "api/courses" path parametrelerini olusturur
    When Courses kullanicisi "GET" sorgusu gonderir
    And Courses kullanicisi response bosy icindeki degerleri consola yazdirir
    Then donen status code 200 olmalidir
    And response body icindeki "remark" degeri "success" olmalidir
    * Courses kullanicisi "AddedCourseID.webinars.id" jsonPath degeri ile idList consola yazdirir
    * Courses kullanicisi "AddedCourseID.webinars.id" jsonPath degeri ile maxID degerini consola yazdirir
    * Courses kullanicisi "AddedCourseID.webinars.id" jsonPath degeri ile minID degerini consola yazdirir
    * Courses kullanicisi "AddedCourseID.webinars.id" jsonPath degeri ile nonExisthingID degerini consola yazdirir
    * Courses kullanicisi "AddedCourseID.webinars.id" jsonPath degeri ile randomID degerini consola yazdirir
    * Courses kullanicisi scope da kullanacagi "maxID"; "minID"; "nonExisthingID" ve "randomID" degerlerini consola yazdirir
