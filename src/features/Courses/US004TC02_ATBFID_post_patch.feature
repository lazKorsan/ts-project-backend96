@Courses
Feature: Bir yönetici olarak API baglantisi üzerinden belirtilen id numarasına sahip course'in bilgilerini güncelleyebilmek istiyorum.

  @US004TC02_ATBFID_post_patch
  Scenario: Negative --> post, PATCH [ADMIN=TRUE],[BODY=FALSE]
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
    * Courses kullanicisi "Non Body Post" ile POST body hazirlar
    * Courses kullanicisi "api/updateCourse/addedID" path parametrelerini olusturur
    * Courses kullanicisi "PATCH" sorgusu gonderir
    * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
    * donen status code 203 olmalidir
    * response body icindeki "remark" degeri "failed" olmalidir
    * response body icindeki "message" degeri "There is no information to update." olmalidir

