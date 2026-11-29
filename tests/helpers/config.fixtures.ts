import {test as base } from '@playwright/test';

export type EnvConfig = {
    envName: string;
    appURL: string;
    dbConfig: {};
    nopCommereceweb : string;
    apiURL: string;
};

export const test = base.extend<EnvConfig>({
    //Define an option and provide a default value.
    //We can later override it in the config file.
    envName: ["test", {option: true}],
    appURL: ["<ProvideURL>",{option: true}],
    dbConfig: [{}, {option: true}],
    nopCommereceweb: ["ProvideURL",{option: true}],
    apiURL: ["<provideURL>",{option: true}],

});

