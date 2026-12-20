import { defineConfig, devices } from "@playwright/test";
import { baseConfig } from "../playwright.config.ts";

export default defineConfig({
    ...baseConfig // Loads all existing config values ...
});
