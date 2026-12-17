import {
    Before, After, setDefaultTimeout, Status, BeforeStep, AfterStep,
    setWorldConstructor, World, IWorldOptions,
} from '@cucumber/cucumber';
import { request, APIRequestContext, APIResponse } from '@playwright/test';
import { Config } from '../../Config'; // Config.ts proje kökündeyse; klasör yapınıza göre yolu düzeltin
import { LoginPluginLogger } from './LoginPluginLogger';

setDefaultTimeout(60 * 1000);

// Step'ler arasında paylaşılan veriler (this.apiContext, this.response ...)
export class ApiWorld extends World {
    apiContext!: APIRequestContext;
    response?: APIResponse;
    responseBody?: any;

    constructor(options: IWorldOptions) {
        super(options);
    }
}
setWorldConstructor(ApiWorld);

let stepCounter = 0;

Before(async function (this: ApiWorld, scenario) {
    // 1. Logger başlangıç kaydı
    stepCounter = 0;
    const tags = scenario.pickle.tags.map(t => t.name).join(', ') || 'Tag Yok';
    const featureFileName =
        scenario.pickle.uri.split('/').pop()?.split('\\').pop() || 'Unknown Feature';
    LoginPluginLogger.logScenarioStart(scenario.pickle.name, tags, featureFileName);

    // 2. Her senaryo için izole API context (cookie/oturum senaryolar arasında karışmaz)
    this.apiContext = await request.newContext({
        baseURL: Config.baseURL,
        extraHTTPHeaders: Config.getDefaultHeaders(),
        timeout: 30000,
    });
});

BeforeStep(function (step) {
    stepCounter++;
    LoginPluginLogger.logStep(step.pickleStep.text, stepCounter);
});

AfterStep(function (step) {
    if (step.result?.status === Status.FAILED) {
        LoginPluginLogger.logError(`Step Başarısız Oldu -> ${step.pickleStep.text}`);
        if (step.result?.message) {
            console.error('❌ HATA DETAYI:\n', step.result.message);
        }
    }
});

After(async function (this: ApiWorld, scenario) {
    const isPassed = scenario.result?.status === Status.PASSED;
    LoginPluginLogger.logScenarioEnd(scenario.pickle.name, isPassed);

    // Senaryo kaldıysa son response'u rapora ekle (Allure/HTML raporunda görünür)
    if (!isPassed && this.response) {
        try {
            const text = await this.response.text();
            this.attach(
                `URL: ${this.response.url()}\nStatus: ${this.response.status()}\n\n${text}`,
                'text/plain'
            );
        } catch {
            // response body okunamadıysa raporlamayı atla
        }
    }

    if (this.apiContext) await this.apiContext.dispose();
});