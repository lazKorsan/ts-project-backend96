import { Given } from "@cucumber/cucumber";
import { Authentication, UserRole } from "../utils/Authentication";
import { ApiDataHelper } from "../utils/ApiDataHelper";
import { Config } from "../../Config";
import { expect, request } from "@playwright/test";


Given(/^PricePlans kullanicisi something any thing wrong$/, function () {

    console.log('Sometihn any thin wrong');
});