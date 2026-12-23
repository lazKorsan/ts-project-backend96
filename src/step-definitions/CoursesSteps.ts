import {After, Before, Given, Then, When} from "@cucumber/cucumber";
import {APIRequestContext, APIResponse, expect, request} from "@playwright/test";
import {Config} from "../../Config";
import {getIDMetrics} from "../utils/API_Methods";
import {CoursesTestData} from "../TestData/CoursesTestData";

/**
 * ID tipleri tek yerde tanimli.
 * Yeni ID eklenecekse sadece buraya bir satir ekle.
 */
const ID_TYPES = [
    "maxID",
    "minID",
    "randomID",
    "nonExistingID",
    "nonExtensionsID",   // senin yaziminla
    "addedID",
    "updatedID",
    "deletedID",
] as const;

type IdType = typeof ID_TYPES[number];

interface CustomWorld {
    apiContext?: APIRequestContext;
    baseURL?: string;
    token?: string;
    tokenType?: string;
    pathParam?: string;
    response?: APIResponse;
    requestBody?: Record<string, any>;
    idList?: number[];
    scopeIDs?: Record<string, number | undefined>;
    ids: Record<IdType, number | undefined>;
}


// ---------------------------------------------------------------------------
// World lifecycle
// ---------------------------------------------------------------------------

Before(async function (this: CustomWorld) {
    this.apiContext = await request.newContext();
    this.ids = {
        maxID: undefined,
        minID: undefined,
        randomID: undefined,
        nonExistingID: undefined,
        nonExtensionsID: undefined,
        addedID: undefined,
        updatedID: undefined,
        deletedID: undefined,
    };
});

After(async function (this: CustomWorld) {
    await this.apiContext?.dispose();
});

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function getByJsonPath(obj: any, path: string): any {
    // "translations[0].locale" -> ["translations", "0", "locale"]
    const keys = path
        .replace(/\[(\d+)\]/g, ".$1")   // [0] -> .0
        .split(".")
        .filter(k => k.length > 0);

    return keys.reduce((current, key) => {
        if (current === undefined || current === null) return undefined;
        return current[key];
    }, obj);
}

function isIdType(key: string): key is IdType {
    return (ID_TYPES as readonly string[]).includes(key);
}

function resolveScopeValue(world: CustomWorld, key: string): number | undefined {
    if (isIdType(key)) {
        return world.ids[key];
    }
    // geriye donuk uyumluluk: "nonExisthingID" yazimi
    if (key === "nonExisthingID") {
        return world.ids.nonExistingID;
    }
    return undefined;
}

// ---------------------------------------------------------------------------
// Given / When
// ---------------------------------------------------------------------------

Given(
    "Courses kullanicisi {string} token ile baseURL olusturur",
    async function (this: CustomWorld, tokenType: string) {
        this.baseURL = Config.baseURL;
        this.tokenType = tokenType.toLowerCase();

        if (this.tokenType === "admin") {
            this.token = Config.token;
        } else if (this.tokenType === "invalid") {
            this.token = Config.invalidToken || "invalid-token-12345";
        } else {
            throw new Error(
                `Desteklenmeyen token tipi: "${tokenType}". Beklenenler: "admin", "invalid".`
            );
        }
    }
);

Given(
    /^Courses kullanicisi "([^"]*)" path parametrelerini olusturur$/,
    async function (this: CustomWorld, pathParam: string) {
        let resolvedPath = pathParam.trim();

        for (const idType of ID_TYPES) {
            const regex = new RegExp(`\\b${idType}\\b`, "g");
            if (regex.test(resolvedPath)) {
                const value = this.ids[idType];
                if (value === undefined) {
                    throw new Error(
                        `Path icinde ${idType} kullanildi ama this.ids.${idType} tanimli degil.`
                    );
                }
                resolvedPath = resolvedPath.replace(regex, String(value));
            }
        }

        this.pathParam = resolvedPath.replace(/^\/+/, "");
        console.log("Olusturulan pathParam:", this.pathParam);
    }
);

When(
    "Courses kullanicisi {string} sorgusu gonderir",
    async function (this: CustomWorld, method: string) {
        if (!this.apiContext || !this.baseURL || !this.pathParam) {
            throw new Error("API context, baseURL veya pathParam hazir degil.");
        }

        const fullUrl = `${this.baseURL.replace(/\/+$/, "")}/${this.pathParam}`;
        const headers: Record<string, string> = this.token
            ? Config.getAuthHeaders(this.token)
            : Config.getDefaultHeaders();

        const httpMethod = method.toUpperCase();

        switch (httpMethod) {
            case "GET":
                this.response = await this.apiContext.get(fullUrl, {headers});
                break;
            case "POST":
                this.response = await this.apiContext.post(fullUrl, {
                    headers,
                    data: this.requestBody,
                });
                break;
            case "PUT":
                this.response = await this.apiContext.put(fullUrl, {
                    headers,
                    data: this.requestBody,
                });
                break;
            case "PATCH":
                this.response = await this.apiContext.patch(fullUrl, {
                    headers,
                    data: this.requestBody,
                });
                break;
            case "DELETE":
                this.response = await this.apiContext.delete(fullUrl, {headers});
                break;
            case "HEAD":
                this.response = await this.apiContext.head(fullUrl, {headers});
                break;
            case "OPTIONS":
                this.response = await this.apiContext.fetch(fullUrl, {
                    method: "OPTIONS",
                    headers,
                });
                break;
            default:
                throw new Error(`Desteklenmeyen HTTP metodu: ${method}`);
        }
    }
);

Given(
    /^Courses kullanicisi request body olarak "([^"]*)" dosyasini kullanir$/,
    async function (this: CustomWorld, fileName: string) {
        const fs = await import("fs");
        const path = await import("path");
        const fullPath = path.resolve(process.cwd(), "test-data", fileName);
        this.requestBody = JSON.parse(fs.readFileSync(fullPath, "utf-8"));
        console.log("Request body yuklendi:", fileName);
    }
);

Given(
    /^Courses kullanicisi request body olarak asagidaki degerleri kullanir$/,
    async function (this: CustomWorld, dataTable: any) {
        this.requestBody = dataTable.hashes()[0];
        console.log("Request body:", this.requestBody);
    }
);

When(
    "Courses kullanicisi response bosy icindeki degerleri consola yazdirir",
    async function (this: CustomWorld) {
        if (!this.response) {
            throw new Error("Henuz bir response alinmadi.");
        }

        const body = await this.response.json();
        console.log("Response Body:", JSON.stringify(body, null, 2));
    }
);

// ---------------------------------------------------------------------------
// Then
// ---------------------------------------------------------------------------

Then(
    "donen status code {int} olmalidir",
    async function (this: CustomWorld, expectedStatus: number) {
        if (!this.response) {
            throw new Error("Henuz bir response alinmadi.");
        }

        expect(this.response.status()).toBe(expectedStatus);
    }
);

Then(
    "response body icindeki {string} degeri {string} olmalidir",
    async function (this: CustomWorld, fieldName: string, expectedValue: string) {
        if (!this.response) {
            throw new Error("Henuz bir response alinmadi.");
        }

        const body = await this.response.json();
        const actualValue = getByJsonPath(body, fieldName);

        expect(actualValue).toBe(expectedValue);


    }
);

/**
 * Tek step, tum ID tiplerini kapsar.
 * Ornek: * Courses kullanicisi "data.items" jsonPath degeri ile maxID degerini consola yazdirir
 */
Then(
    /^Courses kullanicisi "([^"]*)" jsonPath degeri ile (maxID|minID|randomID|nonExistingID|nonExtensionsID|addedID|updatedID|deletedID) degerini consola yazdirir$/,
    async function (this: CustomWorld, jsonPath: string, idType: IdType) {
        if (!this.response) {
            throw new Error("Henuz bir response alinmadi.");
        }

        const metrics = await getIDMetrics(this.response, jsonPath);

        // getIDMetrics donen obje icinde ilgili anahtar var mi?
        const value = (metrics as Record<string, any>)[idType]
            ?? (metrics as Record<string, any>)[idType.replace("ID", "Id")];

        if (value === undefined) {
            throw new Error(`getIDMetrics "${idType}" degerini dondurmedi.`);
        }

        this.ids[idType] = value;
        console.log(`${idType}:`, this.ids[idType]);
    }
);

Then(
    /^Courses kullanicisi "([^"]*)" jsonPath degeri ile idList consola yazdirir$/,
    async function (this: CustomWorld, jsonPath: string) {
        if (!this.response) {
            throw new Error("Henuz bir response alinmadi.");
        }

        const metrics = await getIDMetrics(this.response, jsonPath);

        this.idList = metrics.idList;
        this.ids.minID = metrics.minID;
        this.ids.maxID = metrics.maxID;
        this.ids.randomID = metrics.randomID;
        this.ids.nonExistingID = metrics.nonExistingID;

        console.log("idList:", metrics.idList);
    }
);

/**
 * Response'dan belirli bir jsonPath'teki degeri ID olarak kaydeder.
 * POST/PATCH sonrasi donen id'yi yakalamak icin kullanilir.
 * Ornek: * Courses kullanicisi response body icindeki "data.id" degerini "addedID" olarak kaydeder
 */
Given(
    /^Courses kullanicisi response body icindeki "([^"]*)" degerini "([^"]*)" olarak kaydeder$/,
    async function (this: CustomWorld, jsonPath: string, idType: IdType) {
        if (!this.response) {
            throw new Error("Henuz bir response alinmadi.");
        }

        const body = await this.response.json();
        const value = getByJsonPath(body, jsonPath);

        if (value === undefined) {
            throw new Error(`"${jsonPath}" path'inde deger bulunamadi.`);
        }

        this.ids[idType] = Number(value);
        console.log(`${idType} kaydedildi:`, this.ids[idType]);
    }
);

Then(
    /^Courses kullanicisi scope da kullanacagi "([^"]*)"; "([^"]*)"; "([^"]*)" ve "([^"]*)" degerlerini consola yazdirir$/,
    async function (
        this: CustomWorld,
        key1: string,
        key2: string,
        key3: string,
        key4: string
    ) {
        const scopeIDs: Record<string, number | undefined> = {
            [key1]: resolveScopeValue(this, key1),
            [key2]: resolveScopeValue(this, key2),
            [key3]: resolveScopeValue(this, key3),
            [key4]: resolveScopeValue(this, key4),
        };

        this.scopeIDs = scopeIDs;
        console.table(scopeIDs);
    }
);

Given(
    /^Courses kullanicisi "([^"]*)" degeri ile responseBody icindeki "([^"]*)" degerlerinin esit oldugunu dogrular$/,
    async function (this: CustomWorld, idType: string, jsonPath: string) {
        if (!this.response) {
            throw new Error("Henuz bir response alinmadi.");
        }

        const expectedValue = resolveScopeValue(this, idType);
        if (expectedValue === undefined) {
            throw new Error(
                `"${idType}" degeri world icinde tanimli degil. Once ilgili adimi calistirin.`
            );
        }

        const body = await this.response.json();
        const actualValue = getByJsonPath(body, jsonPath);

        // Her iki tarafi da Number'a cevir, string/number farkini yut
        expect(Number(actualValue)).toBe(Number(expectedValue));

        console.log(
            `"${idType}": ${expectedValue} ile responseBody "${jsonPath}": ${actualValue} degerleri esit.`
        );
    }
);

Given(
    /^Courses kullanicisi "([^"]*)" alaninin var oldugunu dogrular$/,
    async function (this: CustomWorld, jsonPath: string) {
        if (!this.response) {
            throw new Error("Henuz bir response alinmadi.");
        }

        const body = await this.response.json();
        const value = getByJsonPath(body, jsonPath);

        expect(body.data).toHaveProperty(jsonPath)

        console.log(`"${jsonPath}" alani mevcut:`, value);
    }
);
Given(/^Courses kullanicisi "([^"]*)" degerinin (\d+) oldugunu dogrular$/,
    async function (this: CustomWorld, jsonPath: string, expectedValue: number) {
        if (!this.response) {
            throw new Error("Henuz bir response alinmadi.");
        }

        const body = await this.response.json();

        expect(body.data[jsonPath]).toBe(expectedValue);


    });
Given(/^Courses kullanicisi "([^"]*)" bilgisinin "([^"]*)" oldugunu dogrular$/,
    async function (this: CustomWorld, jsonPath: string, expectedValue: string) {
        if (!this.response) {
            throw new Error("Henuz bir response alinmadi.");
        }

        const body = await this.response.json();

        // Once data altinda ara, bulamazsan kokte ara
        let actualValue = getByJsonPath(body.data, jsonPath);
        if (actualValue === undefined) {
            actualValue = getByJsonPath(body, jsonPath);
        }

        expect(actualValue).toBe(expectedValue);


    });
Given(/^Courses kullanicisi "([^"]*)" bilgisinin null oldugunu dogrular$/,
    async function (this: CustomWorld, jsonPath: string,) {
        if (!this.response) {
            throw new Error("Henuz bir response alinmadi.");
        }
        const body = await this.response.json();

        expect(body.data[jsonPath]).toBe(null);

    });

Given(/^Courses kullanicisi "([^"]*)" ile POST body hazirlar$/,
    async function (this: CustomWorld, bodyType: string) {
        const body = CoursesTestData[bodyType];

        if (!body) {
            throw new Error(
                `Bilinmeyen body tipi: "${bodyType}". Mevcutlar: ${Object.keys(CoursesTestData).join(", ")}`
            );
        }

        // Her senaryoda temiz kopya al, referans paylasma
        this.requestBody = JSON.parse(JSON.stringify(body));
        console.log(`"${bodyType}" body hazirlandi:`, this.requestBody);


    })

function mapFieldToIdType(fieldName: string): IdType | undefined {
    const normalized = fieldName.toLowerCase().replace(/\s+/g, "");

    if (normalized.includes("added")) return "addedID";
    if (normalized.includes("updated")) return "updatedID";
    if (normalized.includes("deleted")) return "deletedID";
    if (normalized.includes("max")) return "maxID";
    if (normalized.includes("min")) return "minID";
    if (normalized.includes("random")) return "randomID";
    if (normalized.includes("nonexisting") || normalized.includes("nonextensions")) {
        return "nonExistingID";
    }

    return undefined;
}
Given(/^Courses kullanicisi "([^"]*)" degerini consola yazdirir$/,
    async function (this: CustomWorld, fieldName: string) {
        if (!this.response) {
            throw new Error("Henuz bir response alinmadi.");
        }

        const body = await this.response.json();

        // Response'taki alani dinamik oku
        const rawValue = body[fieldName];

        if (rawValue === undefined) {
            throw new Error(
                `Response body icinde "${fieldName}" alani bulunamadi. Mevcut alanlar: ${Object.keys(body).join(", ")}`
            );
        }

        // Delete string donduruyor, normalize et
        const value = Number(rawValue);

        if (Number.isNaN(value)) {
            throw new Error(`"${fieldName}" degeri sayisal degil: ${rawValue}`);
        }

        // Hangi ID tipine yazilacagini fieldName'den cikar
        const idType = mapFieldToIdType(fieldName);

        if (idType) {
            this.ids[idType] = value;
        } else {
            console.warn(`"${fieldName}" icin ID tipi eslesmedi, sadece loglandi.`);
        }

        console.log(`${fieldName}:`, value);


    });
Given(/^Courses kullanicisi "([^"]*)" ile PATCH body hazirlar$/, function () {

});