@Courses
Feature: Bir yönetici olarak API baglantisi üzerinden belirtilen id numarasına sahip course'in detaylı bilgilerine erisebilmeliyim.

  @US002TC02_ATID_getget
  Scenario: Pozitive --> get, GET [ADMIN=TRUE],[ID=DYNAMIC]
    * Courses kullanicisi "admin" token ile baseURL olusturur
    * Courses kullanicisi "api/courses" path parametrelerini olusturur
    * Courses kullanicisi "GET" sorgusu gonderir
    * donen status code 200 olmalidir
    * response body icindeki "remark" degeri "success" olmalidir
    * Courses kullanicisi "AddedCourseID.webinars.id" jsonPath degeri ile minID degerini consola yazdirir
    * Courses kullanicisi "api/course/minID" path parametrelerini olusturur
    * Courses kullanicisi "GET" sorgusu gonderir
    * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
    * donen status code 200 olmalidir
    * response body icindeki "remark" degeri "success" olmalidir
    * Courses kullanicisi "minID" degeri ile responseBody icindeki "data.id" degerlerinin esit oldugunu dogrular
    * Courses kullanicisi "teacher_id" degerinin 1015 oldugunu dogrular
    * Courses kullanicisi "category_id" degerinin 605 oldugunu dogrular
    * Courses kullanicisi "type" bilgisinin "webinar" oldugunu dogrular
    * Courses kullanicisi "organization_price" bilgisinin null oldugunu dogrular
    * Courses kullanicisi "translations[0].locale" bilgisinin "en" oldugunu dogrular