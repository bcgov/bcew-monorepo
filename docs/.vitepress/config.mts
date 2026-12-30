import { existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vitepress';

type SidebarItem = {
    text: string;
    link?: string;
    collapsed?: boolean;
    items?: SidebarItem[];
};

type Section = {
    text: string;
    items: SidebarItem[];
};

const repoRoot = resolve( import.meta.dirname, '..', '..' );

const packageDisplayNames: Record< string, string > = {
    'bcew-plugin': 'Plugin',
    'bcew-blocks': 'Blocks',
    'bcew-chefs-embed': 'CHEFS Embed',
    'bcew-document-repository': 'Document Repository',
    'bcew-search': 'Search',
};

/**
 * Returns the configured display name, or title-cases the package slug.
 * @param name
 */
function getPackageDisplayName( name: string ): string {
    if ( packageDisplayNames[ name ] ) {
        return packageDisplayNames[ name ];
    }
    return name
        .split( '-' )
        .map( ( word ) => word.charAt( 0 ).toUpperCase() + word.slice( 1 ) )
        .join( ' ' );
}

/**
 * Builds a package sidebar with user topics at top level and grouped developer topics.
 * @param dirName
 * @param sectionTitle
 */
function packageDocsSection(
    dirName: 'plugins' | 'themes',
    sectionTitle: string
): Section {
    const baseDir = resolve( repoRoot, dirName );
    const entries = readdirSync( baseDir, { withFileTypes: true } )
        .filter( ( entry ) => entry.isDirectory() )
        .map( ( entry ) => entry.name )
        .sort( ( a, b ) => a.localeCompare( b ) );

    // Build one sidebar item for each package that has an index page.
    const items = entries.flatMap( ( name ) => {
        const docsIndex = resolve( baseDir, name, 'docs', 'index.md' );
        if ( ! existsSync( docsIndex ) ) {
            return [];
        }

        const docsDir = resolve( baseDir, name, 'docs' );
        const link = `/content/${ dirName }/${ name }/`;
        const sidebarItems: SidebarItem[] = [];

        if ( existsSync( resolve( docsDir ) ) ) {
            sidebarItems.push( {
                text: 'User Guides',
                link: `${ link }index`,
            } );
        }
        if ( existsSync( resolve( docsDir ) ) ) {
            sidebarItems.push( {
                text: 'Developer',
                link: `${ link }developer-docs`,
            } );
        }

        return [
            sidebarItems.length > 0
                ? {
                      text: getPackageDisplayName( name ),
                      link,
                      collapsed: true,
                      items: sidebarItems,
                  }
                : { text: getPackageDisplayName( name ), link },
        ];
    } );

    return {
        text: sectionTitle,
        collapsed: true,
        items:
            items.length > 0
                ? items
                : [
                      {
                          text: `No ${ dirName } docs yet`,
                          link: '/contributing',
                      },
                  ],
    };
}

const monorepoGuideItems = [
    { text: 'Developer Documentation', link: '/developer' },
    { text: 'Architecture', link: '/architecture' },
    { text: 'CI/CD', link: '/ci-cd' },
    { text: 'Maintenance', link: '/maintenance' },
    { text: 'FAQ', link: '/faq' },
];

export default defineConfig( {
    base: process.env.DOCS_BASE ?? '/',
    title: 'BCEW Monorepo Docs',
    description: 'Shared docs for themes, plugins, and monorepo workflows',
    srcExclude: [ '**/README.md' ],
    cleanUrls: true,
    markdown: {
        /**
         * Installs the custom Mermaid fence renderer while preserving others.
         * @param md
         */
        config( md ) {
            const defaultFence = md.renderer.rules.fence;

            // Render Mermaid fences as the site's MermaidDiagram component.
            md.renderer.rules.fence = ( tokens, index, options, env, self ) => {
                const token = tokens[ index ];

                if ( token.info.trim() === 'mermaid' ) {
                    return `<MermaidDiagram code="${ md.utils.escapeHtml( token.content ) }" />`;
                }

                return defaultFence
                    ? defaultFence( tokens, index, options, env, self )
                    : self.renderToken( tokens, index, options );
            };
        },
    },
    themeConfig: {
        nav: [
            { text: 'Home', link: '/' },
            { text: 'Developer', link: '/developer' },
        ],
        sidebar: [
            {
                text: 'Monorepo Guides',
                collapsed: false,
                items: monorepoGuideItems,
            },
            packageDocsSection( 'plugins', 'Plugins Guides' ),
            packageDocsSection( 'themes', 'Themes Guides' ),
        ],
        search: {
            provider: 'local',
        },
        socialLinks: [
            { icon: 'github', link: 'https://github.com/bcgov/bcew-monorepo' },
        ],
    },
} );
