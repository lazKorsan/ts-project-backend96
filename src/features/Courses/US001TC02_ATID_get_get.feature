@Courses
Feature: Bir yönetici olarak API bağlantısı üzerinden courses'e erişebilmek istiyorum.

  @US002TC02_ATID_get_get
  Scenario: Pozitive --> get, GET [ADMIN=TRUE],[ID=DYNAMIC]
  id(x) olaninin response body'de donen bilgileri (teacher_id, creator_id, category_id, type, private, slug, start_date, duration, timezone) doğrulanmalı.
    * Courses kullanicisi "admin" token ile baseURL olusturur
    * Courses kullanicisi "api/courses" path parametrelerini olusturur
    * Courses kullanicisi "GET" sorgusu gonderir
    * donen status code 200 olmalidir
    * response body icindeki "remark" degeri "success" olmalidir
    * Courses kullanicisi "AddedCourseID.webinars.id" jsonPath degeri ile randomID degerini consola yazdirir
    * Courses kullanicisi "api/course/randomID" path parametrelerini olusturur
    * Courses kullanicisi "GET" sorgusu gonderir
    * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
    * donen status code 200 olmalidir
    * response body icindeki "remark" degeri "success" olmalidir
    * Courses kullanicisi "randomID" degeri ile responseBody icindeki "data.id" degerlerinin esit oldugunu dogrular
    * Courses kullanicisi "teacher_id" alaninin var oldugunu dogrular
    * Courses kullanicisi "creator_id" alaninin var oldugunu dogrular
    * Courses kullanicisi "type" alaninin var oldugunu dogrular
    * Courses kullanicisi "private" alaninin var oldugunu dogrular
    * Courses kullanicisi "slug" alaninin var oldugunu dogrular
    * Courses kullanicisi "translations" alaninin var oldugunu dogrular
    * Courses kullanicisi "translations[0].webinar_id" alaninin var oldugunu dogrular


