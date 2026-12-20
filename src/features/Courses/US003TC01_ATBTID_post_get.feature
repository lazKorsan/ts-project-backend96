@Courses
Feature: Bir yönetici olarak API bağlantısı üzerinden yeni bir course kaydı olusturabilmek istiyorum.

  @US003TC01_ATBTID_post_get
  Scenario: Pozitive --> POST, get [ADMIN=TRUE],[BODY=TRUE],[SUB_id=TRUE]
    * Courses kullanicisi "admin" token ile baseURL olusturur
    * Courses kullanicisi "True Create Course" ile POST body hazirlar
    * Courses kullanicisi "api/addCourse" path parametrelerini olusturur
    * Courses kullanicisi "POST" sorgusu gonderir
    * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
    * donen status code 200 olmalidir
    * response body icindeki "remark" degeri "success" olmalidir
    * response body icindeki "Message" degeri "Successfully Added." olmalidir
    * Courses kullanicisi "Added Course ID" degerini consola yazdirir
    * Courses kullanicisi "api/course/addedID" path parametrelerini olusturur
    * Courses kullanicisi "GET" sorgusu gonderir
    * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
    * donen status code 200 olmalidir
    * response body icindeki "remark" degeri "success" olmalidir
    * Courses kullanicisi "addedID" degeri ile responseBody icindeki "data.id" degerlerinin esit oldugunu dogrular
    * Courses kullanicisi "teacher_id" degerinin 870 oldugunu dogrular
    * Courses kullanicisi "type" bilgisinin "course" oldugunu dogrular
    * Courses kullanicisi "category_id" bilgisinin null oldugunu dogrular
    * Courses kullanicisi "price" degerinin 20 oldugunu dogrular
    * Courses kullanicisi "capacity" degerinin 5 oldugunu dogrular
    * Courses kullanicisi "translations[0].title" bilgisinin "Fizik,Kimya ve Biyoloji" oldugunu dogrular
    * Courses kullanicisi "translations[0].title" bilgisinin "Fizik,Kimya ve Biyoloji" oldugunu dogrular

