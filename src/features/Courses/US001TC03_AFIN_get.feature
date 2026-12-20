@Courses
  Feature: Bir yönetici olarak API bağlantısı üzerinden courses'e erişebilmek istiyorum.
    @US001TC03_AFIN_get
    Scenario: Negative --> Get [ADMIN=FALSE],[ID=NONE]
      * Courses kullanicisi "invalid" token ile baseURL olusturur
      * Courses kullanicisi "api/courses" path parametrelerini olusturur
      * Courses kullanicisi "GET" sorgusu gonderir
      * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
      * donen status code 401 olmalidir
      * response body icindeki "message" degeri "Unauthenticated." olmalidir