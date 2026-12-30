const { createRequire } = require( 'node:module' );
const wpScriptsPath = require.resolve( '@wordpress/scripts/package.json' );
const wpScriptsRequire = createRequire( wpScriptsPath );
const wordpressEslint = wpScriptsRequire( '@wordpress/eslint-plugin' );

module.exports = [
    ...wordpressEslint.configs.recommended,
    {
        ignores: [
            '.pnpm-store/**',
            'docs/.vitepress/cache/**',
            '**/build/**',
            '**/__release-archive__/**',
            '**/node_modules/**',
            '**/vendor/**',
            '**/dist/**',
            '**/coverage/**',
            'tools/monorepo/src/generators/**/files/**',
            'tools/monorepo/src/generators/block/templates/**',
        ],
    },
    {
        rules: {
            'no-console': 'production' === process.env.NODE_ENV ? 2 : 0,
        },
    },
    {
        files: [ '**/*.{js,ts,tsx,cts,mts}' ],
        rules: {
            'jsdoc/no-undefined-types': 'off',
            'no-unused-vars': 'warn',
        },
    },
];
