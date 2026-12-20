import {After, Before, Given, Then, When} from "@cucumber/cucumber";
import {APIRequestContext, APIResponse, expect, request} from "@playwright/test";
import {Config} from "../../Config";
import {getIDMetrics} from "../utils/API_Methods";
import {maxID} from "../Tests/Courses/US001TC01_ATIN_get.spec";

interface CustomWorld {
    apiContext?: APIRequestContext;
    baseURL?: string;
    token?: string;
    tokenType?: string;
    pathParam?: string;
    response?: APIResponse;
    maxID?: number;
    minID?: number;
    randomID?: number;
    nonExistingID?: number;
    idList?: number[];
    scopeIDs?: Record<string, number | undefined>;
}

Before(async function (this: CustomWorld) {
    this.apiContext = await request.newContext();
});

After(async function (this: CustomWorld) {
    await this.apiContext?.dispose();
});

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

        if (resolvedPath.includes("randomID")) {
            if (this.randomID === undefined) {
                throw new Error("Path icinde randomID kullanildi ama this.randomID tanimli degil.");
            }
            resolvedPath = resolvedPath.replace(/\brandomID\b/g, String(this.randomID));
        }

        if (resolvedPath.includes("minID")) {
            if (this.minID === undefined) {
                throw new Error("Path icinde minID kullanildi ama this.minID tanimli degil.");
            }
            resolvedPath = resolvedPath.replace(/\bminID\b/g, String(this.minID));
        }

        if (resolvedPath.includes("maxID")) {
            if (this.maxID === undefined) {
                throw new Error("Path icinde maxID kullanildi ama this.maxID tanimli degil.");
            }
            resolvedPath = resolvedPath.replace(/\bmaxID\b/g, String(this.maxID));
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

        if (httpMethod === "GET") {
            this.response = await this.apiContext.get(fullUrl, {headers});
        } else {
            throw new Error(`Desteklenmeyen HTTP metodu: ${method}`);
        }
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
        expect(body[fieldName]).toBe(expectedValue);
    }
);

Then(
    /^Courses kullanicisi "([^"]*)" jsonPath degeri ile maxID degerini consola yazdirir$/,
    async function (this: CustomWorld, jsonPath: string) {
        if (!this.response) {
            throw new Error("Henuz bir response alinmadi.");
        }

        const {maxID, minID, randomID, nonExistingID} = await getIDMetrics(
            this.response,
            jsonPath
        );

        this.maxID = maxID;
        console.log("maxID:", this.maxID);
    }
);
Then(/^Courses kullanicisi "([^"]*)" jsonPath degeri ile idList consola yazdirir$/,
    async function (this: CustomWorld, jsonPath: string) {

        if (!this.response) {
            throw new Error("Henuz bir response alinmadi.");
        }

        const {idList, minID, maxID, nonExistingID, randomID} = await getIDMetrics(
            this.response,
            jsonPath
        );

        this.idList = idList;
        this.minID = minID;
        this.maxID = maxID;
        this.nonExistingID = nonExistingID;
        this.randomID = randomID;

        console.log("idList:", idList);


    });
Then(/^Courses kullanicisi "([^"]*)" jsonPath degeri ile minID degerini consola yazdirir$/,
    async function (this: CustomWorld, jsonPath: string) {

        if (!this.response) {
            throw new Error("Henuz bir response alinmadi.");
        }

        const {minID} = await getIDMetrics(
            this.response,
            jsonPath
        );


        this.minID = minID;
        console.log("minID:", minID);

    });
Then(/^Courses kullanicisi "([^"]*)" jsonPath degeri ile nonExisthingID degerini consola yazdirir$/,
    async function (this: CustomWorld, jsonPath: string) {

        if (!this.response) {
            throw new Error("Henuz bir response alinmadi.");
        }

        const {nonExistingID} = await getIDMetrics(
            this.response,
            jsonPath
        );


        this.nonExistingID = nonExistingID;
        console.log("nonExistingID:", nonExistingID);

    });
Then(/^Courses kullanicisi "([^"]*)" jsonPath degeri ile randomID degerini consola yazdirir$/,
    async function (this: CustomWorld, jsonPath: string) {

        if (!this.response) {
            throw new Error("Henuz bir response alinmadi.");
        }

        const {randomID} = await getIDMetrics(
            this.response,
            jsonPath
        );


        this.randomID = randomID;
        console.log("randomID:", randomID);

    });

function resolveScopeValue(world: CustomWorld, key: string): number | undefined {
    switch (key) {
        case "maxID":
            return world.maxID;
        case "minID":
            return world.minID;
        case "randomID":
            return world.randomID;
        case "nonExistingID":
        case "nonExisthingID":
            return world.nonExistingID;
        default:
            return undefined;
    }
}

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

function getByJsonPath(obj: any, path: string): any {
    return path.split(".").reduce((current, key) => {
        if (current === undefined || current === null) return undefined;
        return current[key];
    }, obj);
}

Given(/^Courses kullanicisi "([^"]*)" degeri ile responseBody icindeki "([^"]*)" degerlerinin esit oldugunu dogrular$/,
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

        expect(actualValue).toBe(expectedValue);

        console.log(`"randomID":${expectedValue} ile get sorgusundan ${actualValue} deger esit `)


    });
Given(/^Courses kullanicisi "([^"]*)" alaninin var oldugunu dogrular$/,
    async function (this: CustomWorld, jsonPath: string) {
        if (!this.response) {
            throw new Error("Henuz bir response alinmadi.");
        }

        const body = await this.response.json();   // await şart


        expect(body.data).toHaveProperty(jsonPath);

        console.log(`Courses kullanicisi "${jsonPath}" alaninin var oldugunu dogrular`)


    });