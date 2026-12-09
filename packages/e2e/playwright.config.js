import fs from 'fs';
import path from 'path';
import { defineConfig } from '@playwright/test';
import baseConfig from '@wordpress/scripts/config/playwright.config.js';

const chromiumProject = baseConfig.projects[ 0 ];
const configFile = '.wp-env.json';
const configPath = path.resolve( process.cwd(), configFile );
if ( fs.existsSync( configPath ) ) {
    const wpEnv = JSON.parse( fs.readFileSync( configPath ) );
    const port = wpEnv.port || 8889;
    process.env.WP_BASE_URL = `http://localhost:${ port }`;
    process.env.WP_BASE_PORT = port;
}

const config = defineConfig( {
    ...baseConfig,
    use: {
        ...baseConfig.use,
        baseURL: process.env.WP_BASE_URL,
    },
    webServer: {
        ...baseConfig.webServer,
        port: process.env.WP_BASE_PORT,
        command: 'npx run wp-env start',
    },
    testDir: './tests/e2e',
    snapshotPathTemplate:
        '{testDir}/{testFileDir}/__snapshots__/{arg}-chromium{ext}',
    retries: process.env.CI ? 2 : 0,
    workers: 1,
    expect: {
        ...baseConfig.expect,
        toHaveScreenshot: {
            ...baseConfig.expect?.toHaveScreenshot,
            animations: 'disabled',
            caret: 'hide',
            timeout: 30000,
        },
    },
    projects: [
        {
            ...chromiumProject,
            name: 'e2e',
            testDir: './tests/e2e',
        },
        {
            ...chromiumProject,
            name: 'accessibility',
            testDir: './tests/accessibility',
        },
        {
            ...chromiumProject,
            name: 'screenshot',
            testDir: './tests/screenshot',
            expect: {
                toHaveScreenshot: {
                    pathTemplate:
                        '{testDir}/{testFileDir}/__snapshots__/{arg}-chromium{ext}',
                },
            },
        },
    ],
} );

export default config;
