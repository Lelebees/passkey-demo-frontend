import type {Transport} from "@sveltejs/kit";

export class PasskeyDto {
    id: string;
    browser: string;
    operatingSystem: string;
    createdAt: Date;


    constructor(id: string, browser: string, operatingSystem: string, createdAt: Date) {
        this.id = id;
        this.browser = browser;
        this.operatingSystem = operatingSystem;
        this.createdAt = createdAt;
    }

    static transport: Transport = {
        PasskeyDto: {
            encode: value => value instanceof PasskeyDto && [value.id, value.browser, value.operatingSystem, value.createdAt],
            decode: ([id, browser, operatingSystem, createdAt]) => new PasskeyDto(id, browser, operatingSystem, createdAt)
        }
    }
}