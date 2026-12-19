import {APIResponse} from "@playwright/test";
import {LoggerHelper} from "./LoggerHelper";


export async function getIDMetrics(response: APIResponse, jsonPath: string) {
    const body = await response.json();

    // 1. Path'e göre ID listesini çıkar
    const idList = jsonPath.split('.').reduce((acc: any[], key: string) => {
        return acc.flatMap(item => {
            if (item === null || item === undefined) return [];
            const value = item[key];
            return Array.isArray(value) ? value : [value];
        });
    }, [body])
        .filter(val => val !== undefined && val !== null)
        .map(Number);

    if (idList.length === 0) {
        throw new Error(`'${jsonPath}' yolunda herhangi bir ID bulunamadı!`);
    }

    // 2. İhtiyacın olan tüm değerleri hesapla
    const minID = Math.min(...idList);
    const maxID = Math.max(...idList);
    const nonExistingID = maxID + 5;
    const randomID = idList[Math.floor(Math.random() * idList.length)];

    LoggerHelper.logInfo(`Min: ${minID}, Max: ${maxID}, Random: ${randomID}, NonExisting: ${nonExistingID}`);

    // 3. Hepsini tek bir obje olarak döndür
    return {
        idList,
        minID,
        maxID,
        nonExistingID,
        randomID
    };
}