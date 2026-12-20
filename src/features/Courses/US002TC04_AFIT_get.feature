@Courses
  Feature:Bir yönetici olarak API baglantisi üzerinden belirtilen id numarasına sahip course'in detaylı bilgilerine erisebilmeliyim.
@US002TC04_AFIT_get
    Scenario:
      * Courses kullanicisi "invalid" token ile baseURL olusturur
      * Courses kullanicisi "api/course/1" path parametrelerini olusturur
      * Courses kullanicisi "GET" sorgusu gonderir
      * Courses kullanicisi response bosy icindeki degerleri consola yazdirir
      * donen status code 401 olmalidir
      * response body icindeki "message" degeri "Unauthenticated." olmalidir