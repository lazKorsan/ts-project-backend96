@Courses
Feature: Bir yönetici olarak API baglantisi üzerinden belirtilen id numarasına sahip course'in detaylı bilgilerine erisebilmeliyim.

  @US002TC03_A2_ATID_get_get
  Scenario: Negative --> GET [ADMIN=TRUE],[ID=FALSE]
    * Courses kullanicisi "admin" token ile baseURL olusturur
    * Courses kullanicisi "api/course/" path parametrelerini olusturur
    * Courses kullanicisi "GET" sorgusu gonderir
    * donen status code 203 olmalidir
    * response body icindeki "remark" degeri "failed" olmalidir