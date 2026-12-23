@Courses
  Feature: Bir yönetici olarak API baglantisi üzerinden belirtilen id numarasına sahip course bilgilerini silebilmek istiyorum.
    @US005TC04_ATBTID_post_delete_get
    Scenario: Pozitive --> post, DELETE, GET [ADMIN=TRUE],[ID=DYNAMİC]
      * Courses kullanicisi "admin" token ile baseURL olusturur
      * Courses kullanicisi "True Create Course" ile POST body hazirlar
      * Courses kullanicisi "api/addCourse" path parametrelerini olusturur
      * Courses kullanicisi "POST" sorgusu gonderir
      * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
      * donen status code 200 olmalidir
      * response body icindeki "remark" degeri "success" olmalidir
      * response body icindeki "Message" degeri "Successfully Added." olmalidir
      * Courses kullanicisi "Added Course ID" degerini consola yazdirir
      * Courses kullanicisi "api/deleteCourse/addedID" path parametrelerini olusturur
      * Courses kullanicisi "DELETE" sorgusu gonderir
      * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
      * donen status code 200 olmalidir
      * response body icindeki "remark" degeri "success" olmalidir
      * response body icindeki "Message" degeri "Successfully Deleted." olmalidir
      * Courses kullanicisi "Deleted Course ID" degerini consola yazdirir
      * Courses kullanicisi "addedID" degeri ile responseBody icindeki "Deleted Course ID" degerlerinin esit oldugunu dogrular
      * Courses kullanicisi "api/course/addedID" path parametrelerini olusturur
      * Courses kullanicisi "GET" sorgusu gonderir
      * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
      * donen status code 203 olmalidir
      * response body icindeki "remark" degeri "failed" olmalidir
      * response body icindeki "data.message" degeri "There is not course for this id." olmalidir