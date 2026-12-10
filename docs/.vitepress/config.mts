import {
  symlinkSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  lstatSync,
  unlinkSync
} from 'node:fs';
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

const repoRoot = resolve(__dirname, '..', '..');
const docsRoot = resolve(__dirname, '..');

const packageDisplayNames: Record<string, string> = {
  'bcew-plugin': 'Plugin',
  'bcew-blocks': 'Blocks',
  'bcew-chefs-embed': 'CHEFS Embed',
  'bcew-document-repository': 'Document Repository',
  'bcew-search': 'Search',
};

/** Copies each project's root README into the VitePress source directory. */
function prepareProjectReadmes(): void {
  for (const dirName of ['plugins', 'themes']) {
    const baseDir = resolve(repoRoot, dirName);

    if (!existsSync(baseDir)) {
      continue;
    }

    const entries = readdirSync(baseDir, { withFileTypes: true });

    for (const entry of entries) {
      if (!entry.isDirectory()) {
        continue;
      }

      const projectDir = resolve(baseDir, entry.name);
      const readmePath = resolve(projectDir, 'README.md');
      const docsIndex = resolve(projectDir, 'docs', 'index.md');

      if (!existsSync(readmePath) || !existsSync(docsIndex)) {
        continue;
      }

      const destinationDir = resolve(
        docsRoot,
        'content',
        dirName,
        entry.name
      );

      mkdirSync(destinationDir, { recursive: true });
      const destination = resolve(destinationDir, 'README.md');
      if (existsSync(destination) && !lstatSync(destination).isSymbolicLink()) {
        unlinkSync(destination);
      }
      if (!existsSync(destination)) {
        symlinkSync(readmePath, destination, 'file');
      }
    }
  }
}


/** Returns the configured display name, or title-cases the package slug. */
function getPackageDisplayName(name: string): string {
  if (packageDisplayNames[name]) {
    return packageDisplayNames[name];
  }
  return name
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/** Formats a markdown filename or folder name for display in the sidebar. */
function formatDocTitle(key: string): string {
  return key
    .replace(/^DSWP/, '')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

/** Builds sidebar links for the markdown pages and folders beneath an audience. */
function buildSidebarForDir(dirPath: string, urlPrefix: string): SidebarItem[] {
  if (!existsSync(dirPath)) {
    return [];
  }

  // Keep topic navigation stable and alphabetical.
  const entries = readdirSync(dirPath, { withFileTypes: true }).sort((a, b) =>
    a.name.localeCompare(b.name)
  );
  const items: SidebarItem[] = [];
  for (const entry of entries) {
    if (entry.isFile() && entry.name.endsWith('.md')) {
      const slug = entry.name.replace(/\.md$/, '');
      if (slug === 'index' ) {
        continue;
      }

      const content = readFileSync(resolve(dirPath, entry.name), 'utf8');
      const title = content.match(/^#\s+(.+)$/m)?.[1] ?? formatDocTitle(slug);
      items.push({ text: title, link: `${urlPrefix}/${slug}` });
    } else if (
      entry.isDirectory() &&
      !['images', 'public', 'vendor', 'node_modules', 'src', 'tests', 'docs'].includes(entry.name) &&
      entry.name !== 'images' &&
      entry.name !== 'public' &&
      !entry.name.startsWith('.')
    ) {
      if (entry.name === 'guide') {
        const guideItems = buildSidebarForDir(
          resolve(dirPath, 'guide'),
          `${urlPrefix}/guide`
        );
        items.push(...guideItems);
      } else {
        const subDirPath = resolve(dirPath, entry.name);
        const subItems = buildSidebarForDir(
          subDirPath,
          `${urlPrefix}/${entry.name}`
        );
        const indexPath = resolve(subDirPath, 'index.md');
        if (subItems.length > 0 || existsSync(indexPath)) {
          items.push({
            text: formatDocTitle(entry.name),
            ...(existsSync(indexPath)
              ? { link: `${urlPrefix}/${entry.name}/` }
              : {}),
            ...(subItems.length > 0
              ? { collapsed: true, items: subItems }
              : {})
          });
        }
      }
    }
  }

  return items;
}

/** Builds a package sidebar with user topics at top level and grouped developer topics. */
function packageDocsSection(
  dirName: 'plugins' | 'themes',
  sectionTitle: string
): Section {
  const baseDir = resolve(repoRoot, dirName);
  const entries = readdirSync(baseDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b));

  // Build one sidebar item for each package that has an index page.
  const items = entries.flatMap((name) => {
    const docsIndex = resolve(baseDir, name, 'docs', 'index.md');
    if (!existsSync(docsIndex)) {
      return [];
    }

    const docsDir = resolve(baseDir, name, 'docs');
    const developerDir = resolve(baseDir, name);
    const link = `/content/${dirName}/${name}/`;
  
    const sidebarItems: SidebarItem[] = [];

    if (existsSync(resolve(docsDir))) {
      // Put user-facing topics directly under the package.
      console.log('user docs')
       sidebarItems.push({
        text: 'User Guides',
        link: `${link}index`
      });
    }
    if (existsSync(resolve(developerDir, 'README.md'))) {
      sidebarItems.push({
        text: 'Developer',
        link: `${link}README`
      });
    }


    return [
      sidebarItems.length > 0
        ? {
            text: getPackageDisplayName(name),
            link,
            collapsed: true,
            items: sidebarItems
          }
        : { text: getPackageDisplayName(name), link }
    ];
  });

  return {
    text: sectionTitle,
    collapsed: true,
    items:
      items.length > 0
        ? items
        : [
            {
              text: `No ${dirName} docs yet`,
              link: '/contributing'
            }
          ]
  };
}

const monorepoGuideItems = [
  { text: 'Developer Documentation', link: '/developer' },
  { text: 'Architecture', link: '/architecture' },
  { text: 'CI/CD', link: '/ci-cd' },
  { text: 'Maintenance', link: '/maintenance' },
  { text: 'FAQ', link: '/faq' },

];

prepareProjectReadmes();

export default defineConfig({
  base: process.env.DOCS_BASE ?? '/',
  title: 'BCEW Monorepo Docs',
  description: 'Shared docs for themes, plugins, and monorepo workflows',
  srcExclude: [
    '**/vendor/**',
    '**/node_modules/**',
    '**/README.md',
    '!content/plugins/*/README.md',
    '!content/themes/*/README.md'
  ],
  cleanUrls: true,
  markdown: {
    /** Installs the custom Mermaid fence renderer while preserving others. */
    config(md) {
      const defaultFence = md.renderer.rules.fence;

      // Render Mermaid fences as the site's MermaidDiagram component.
      md.renderer.rules.fence = (tokens, index, options, env, self) => {
        const token = tokens[index];

        if (token.info.trim() === 'mermaid') {
          return `<MermaidDiagram code="${md.utils.escapeHtml(token.content)}" />`;
        }

        return defaultFence
          ? defaultFence(tokens, index, options, env, self)
          : self.renderToken(tokens, index, options);
      };
    }
  },
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Developer', link: '/developer' }
    ],
    sidebar: [
      {
        text: 'Monorepo Guides',
        collapsed: false,
        items: monorepoGuideItems
      },
      packageDocsSection('plugins', 'Plugins Guides'),
      packageDocsSection('themes', 'Themes Guides')
    ],
    search: {
      provider: 'local'
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/bcgov/bcew-monorepo' }
    ]
  }
});
