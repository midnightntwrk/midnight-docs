// This file is part of midnight-docs.
// SPDX-License-Identifier: Apache-2.0

// @ts-check
require("dotenv").config();

const { themes: prismThemes } = require("prism-react-renderer");
const lightCodeTheme = prismThemes.github;
const darkCodeTheme = prismThemes.dracula;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Midnight Docs",
  tagline: "Midnight DUST is cool",
  favicon: "img/favicon.ico",

  markdown: { 
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: "warn",
      onBrokenMarkdownImages: "warn",
    } 
  },
  themes: [
    "@docusaurus/theme-mermaid",
  ],

  url: "https://docs.midnight.network",
  baseUrl: "/",
  trailingSlash: false,

  organizationName: "midnightntwrk",
  projectName: "midnight-docs",

  onBrokenLinks: "warn",

  plugins: [
    // MAIN DOCS
    [
      "@docusaurus/plugin-content-docs",
      {
        id: "main",
        path: "docs",
        routeBasePath: "/",
        lastVersion: "current",
        versions: {
          current: {
            label: "v1",
          },
          "0.0.0": {
            label: "v0 (Legacy)",
          },
        },
        sidebarPath: require.resolve("./sidebars.main.js"),
        editUrl: "https://github.com/midnightntwrk/midnight-docs/edit/main/",
        showLastUpdateTime: true,
        showLastUpdateAuthor: false,
        async sidebarItemsGenerator({defaultSidebarItemsGenerator, ...args}) {
          const sidebarItems = await defaultSidebarItemsGenerator(args);
          
          // Filter function to process sidebar items recursively
          const processItems = (items) => {
            return items.map((item) => {
              // If this is a category
              if (item.type === 'category') {
                // Check if this is the Release notes category
                if (item.label === 'Release notes' && item.items) {
                  // Filter out all subcategories, keep only doc items
                  const docsOnly = item.items.filter(subItem => subItem.type === 'doc');
                  return { ...item, items: docsOnly };
                }
                
                // For other categories, recursively process their items
                if (item.items) {
                  return { ...item, items: processItems(item.items) };
                }
              }
              
              return item;
            });
          };
          
          return processItems(sidebarItems);
        },
      },
    ],

    // COMPACT DOCS
    // [
    //   "@docusaurus/plugin-content-docs",
    //   {
    //     id: "compact",
    //     path: "compact",
    //     routeBasePath: "compact",
    //     sidebarPath: require.resolve("./sidebars.compact.js"),
    //     editUrl: "https://github.com/midnightntwrk/midnight-docs/edit/main/",
    //     showLastUpdateTime: true,
    //     showLastUpdateAuthor: false,
    //   },
    // ],

    // API REFERENCE DOCS
    [
      "@docusaurus/plugin-content-docs",
      {
        id: "apis",
        path: "api-reference",
        routeBasePath: "api-reference",
        sidebarPath: require.resolve("./sidebars.apis.js"),
        editUrl: "https://github.com/midnightntwrk/midnight-docs/edit/main/",
        showLastUpdateTime: true,
        showLastUpdateAuthor: false,
      },
    ],

    // SDKs DOCS
    [
      "@docusaurus/plugin-content-docs",
      {
        id: "sdks",
        path: "sdks",
        routeBasePath: "sdks",
        sidebarPath: require.resolve("./sidebars.sdks.js"),
        editUrl: "https://github.com/midnightntwrk/midnight-docs/edit/main/",
        showLastUpdateTime: true,
        showLastUpdateAuthor: false,
      },
    ],

    // INDEXER SCHEMA DOCS
    [
      "@graphql-markdown/docusaurus",
      /** @type {import('@graphql-markdown/types').ConfigOptions} */
      {
        schema: "./static/midnight-indexer/schema-v4.graphql",
        rootPath: "api-reference", // docs will be generated under './api-reference/midnight-indexer' (rootPath/baseURL)
        baseURL: "midnight-indexer",
        loaders: {
          GraphQLFileLoader: "@graphql-tools/graphql-file-loader", // local file schema
        },
        // Optional advanced settings
        pretty: true,
        // 1.39.0 added anonymous usage telemetry that runs on every graphql-to-doc call; opt out.
        telemetry: false,
      },
    ],

    // BLOG
    [
      "./plugins/blog-plugin.js",
      {
        id: "default",
        blogTitle: "Dev Diaries",
        blogDescription: "Updates, insights, and dev news from Midnight.",
        showReadingTime: true,
        routeBasePath: "blog",
        path: "./blog",
        blogListComponent: require.resolve("./src/components/BlogIndex/index.js"),
        blogPostComponent: "@theme/BlogPostPage",
        blogTagsListComponent: "@theme/BlogTagsListPage",
        blogTagsPostsComponent: "@theme/BlogTagsPostsPage",
        postsPerPage: "ALL",
        blogSidebarTitle: "All posts",
        blogSidebarCount: "ALL",
        onInlineAuthors: "ignore",
        onUntruncatedBlogPosts: "ignore",
      },
    ],

    // CLIENT REDIRECTS
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          // Kapa MCP server moved from community to the core AI integration section
          {
            from: '/sdks/community/ai-tools/kapa-mcp-server',
            to: '/ai-integration/kapa-mcp-server',
          },
          // Midnight Academy is retired; old Academy links land on the Hello World quick start
          {
            from: [
              '/academy',
              '/academy/module-1',
              '/academy/module-2',
              '/academy/module-3',
              '/academy/module-4',
              '/academy/module-5',
              '/academy/module-6',
              '/academy/module-7',
              '/academy/module-8',
            ],
            to: '/getting-started/hello-world',
          },
          {
            from: '/category/tutorials',
            to: '/tutorials',
          },
          // Retired Examples section
          {
            from: [
              '/category/examples',
              '/category/contracts',
              '/category/dapps',
              '/examples',
              '/examples/contracts',
              '/examples/dapps',
            ],
            to: '/tutorials',
          },
          {
            from: '/examples/contracts/calculator',
            to: '/guides/private-state-witnesses',
          },
          {
            from: '/examples/contracts/token-transfers',
            to: '/tokens/overview',
          },
          {
            from: '/examples/contracts/private-guest-list',
            to: '/tutorials/private-party/smart-contract',
          },
          {
            from: '/examples/contracts/election',
            to: '/concepts/how-midnight-works/keeping-data-private',
          },
          {
            from: '/examples/contracts/private-reserve-auction',
            to: '/guides/build-a-private-smart-contract',
          },
          {
            from: '/examples/contracts/battleship-simple',
            to: '/tutorials/battleship/smart-contract',
          },
          {
            from: '/examples/dapps/leaderboard',
            to: '/tutorials/leaderboard',
          },
          {
            from: '/examples/dapps/zkloan',
            to: '/tutorials/zk-loan',
          },
          // Retired Counter and Bulletin board tutorials and DApp examples
          {
            from: [
              '/category/counter',
              '/tutorials/counter',
              '/tutorials/counter/smart-contract',
              '/tutorials/counter/counter-cli',
              '/examples/dapps/counter',
              '/category/bulletin-board',
              '/tutorials/bboard',
              '/tutorials/bboard/smart-contract',
              '/tutorials/bboard/bboard-cli',
              '/tutorials/bboard/bboard-api-implementation',
              '/tutorials/bboard/bboard-cli-implementation',
              '/examples/dapps/bboard',
            ],
            to: '/tutorials',
          },
          {
            from: '/category/battleship',
            to: '/tutorials/battleship',
          },
          {
            from: '/category/leaderboard',
            to: '/tutorials/leaderboard',
          },
          {
            from: '/category/zk-loan',
            to: '/tutorials/zk-loan',
          },
          {
            from: [
              '/ai-tools/midnight-mcp-ai-assisted-development',
              '/category/ai-tools',
            ],
            to: '/',
          },
        ],
      },
    ],

    // LLMS TXT GENERATOR
    [
      '@signalwire/docusaurus-plugin-llms-txt',
      {
        siteTitle: 'Midnight Docs',
        siteDescription: 'Comprehensive documentation for building on Midnight.',
        depth: 2,
        content: {
          enableLlmsFullTxt: true,
          includeVersionedDocs: false,
          enableMarkdownFiles: true,
          includeGeneratedIndex: false,
          // Write full https://docs.midnight.network/... links in llms.txt and the .md files.
          relativePaths: false,
          excludeRoutes: [
                  '_architecture/*', 
                  '_contribute/*', 
                  '_learn/*', 
                  '_legal/*', 
                  '_develop/*', 
                  '_operate/*', 
                  '_other/*', 
                  '_validate/*', 
                  '/tags/**',
                  '/sdks/tags/**',
                  '/api-reference/tags/**',
                  '/search',
                  '/archive/**'
                ],
        },
        // Section order in llms.txt. Patterns match route paths: '/section/**' for a folder, '/page' for a single page.
        // The overview is the root page (slug: /), which the plugin always lists first.
        // A top-level section that matches no pattern goes to the end, after the API reference, so add new sections above it.
        includeOrder: [
              '/what-is-midnight',
              '/getting-started/**',
              '/tutorials/**',
              '/guides/**',
              '/how-to/**',
              '/concepts/**',
              '/tokens/**',
              '/compact/**',
              '/sdks/**',
              '/ai-integration/**',
              '/nodes/**',
              '/relnotes/**',
              '/glossary',
              '/troubleshoot/**',
              // Keep the API reference last. It is most of the file, so a section listed after it starts past character 100,000.
              '/api-reference/**',
          ],
      }
    ],

    require.resolve("./plugins/webpack-yaml-loader"),
  ],

  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  customFields: {
    posthogApiKey: process.env.POSTHOG_API_KEY,
    posthogApiHost: process.env.POSTHOG_API_HOST,
    posthogProjectId: process.env.POSTHOG_PROJECT_ID,

    // "Was this page helpful?" in the doc footer. Off unless this is exactly
    // "true", so having PostHog keys set is not enough to start collecting.
    pageFeedbackEnabled: process.env.PAGE_FEEDBACK_ENABLED === 'true',

    // Typesense search-only API key (safe to expose in client)
    typesenseSearchApiKey: process.env.TYPESENSE_SEARCH_API_KEY,
    typesenseHost: process.env.TYPESENSE_HOST,
    typesenseCollectionName: process.env.TYPESENSE_COLLECTION_NAME || 'midnight-docs',

    githubEditBase: 'https://github.com/midnightntwrk/midnight-docs/edit/main/',
    githubRawBase:  'https://raw.githubusercontent.com/midnightntwrk/midnight-docs/main/',
  },

  scripts: [
  { src: "/add-theme-class.js", async: true },
  { src: "/theme-sync.js", async: true },
  { src: "/force-theme.js", async: true },
  { src: "/common-room-signal.js", async: false },
  {
    src: "https://cmp.osano.com/AzZXI3TYiFWNB5yus/1489a4c7-fc85-49c4-99a3-1367c5a5ba96/osano.js",
    async: false,
  },
  {
    src: "https://widget.kapa.ai/kapa-widget.bundle.js",
    "data-website-id": "54f87db5-cd75-47b9-8bcc-94cd1c5cc86f",
    "data-project-name": "Midnight",
    "data-project-color": "#000000",
    "data-project-logo":
      "https://pbs.twimg.com/profile_images/1707073625214582784/MsMpvtzV_200x200.jpg",
    "data-modal-z-index": "10000",
    "data-button-position-bottom": "120px",
    "data-button-position-right": "10px",
    "data-modal-override-open-id": "custom-ask-ai-button",
    "data-modal-title": "Need help with Midnight? Ask me anything!",
    "data-mcp-enabled": "true",
    "data-mcp-server-url": "https://midnight.mcp.kapa.ai",
    async: true,
  },
],

  presets: [
    [
      "classic",
      {
        sitemap: { 
          changefreq: "weekly", 
          lastmod: 'date', // date of last modification of the page
          priority: 0.5, 
          filename: "sitemap.xml",
          ignorePatterns: ['/tags/**', '/archive/**', '/0.0.0/**', '/next/**'],
        },
        gtag: process.env.GOOGLE_TAG_MANAGER_ID
          ? { trackingID: process.env.GOOGLE_TAG_MANAGER_ID }
          : undefined,
        googleTagManager: {
          containerId: 'GTM-NQ6MC73Q',
        },
        docs: false, // we use standalone docs plugins
        blog: false,
        theme: {
          customCss: [
            require.resolve("./src/css/custom.css"),
            require.resolve("./src/css/osano.css"),
          ],
        },
      },
    ],
  ],

  /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
  themeConfig: {
    image: "img/og-image.png",
    metadata: [
      { name: "algolia-site-verification", content: "71D46C846F83C714" },
    ],

    algolia: {
      appId: process.env.ALGOLIA_APP_ID || 'Q7T3VYHX3K',
      apiKey: process.env.ALGOLIA_SEARCH_KEY || 'placeholder',
      indexName: "Midnight Docs",
      contextualSearch: true,
      searchPagePath: "search",
      searchParameters: {},
    },

    navbar: {
      logo: {
        alt: "Midnight Logo",
        src: "img/midnight-header-logo-light.svg",
        srcDark: "img/midnight-header-logo-dark.svg",
        href: "/",
      },
      items: [
        { to: "/api-reference",  label: "API reference",  position: "left",  activeBaseRegex: "^/api-reference(/|$)" },
        { to: "/sdks",  label: "SDKs",  position: "left",  activeBaseRegex: "^/sdks(/|$)" },
        { to: "/compact",  label: "Compact",  position: "left",  activeBaseRegex: "^/compact(/|$)" },
        { to: "/blog",  label: "Dev Diaries",  position: "left",  activeBaseRegex: "^/blog(/|$)" },
        // {
        //   type: 'docsVersionDropdown',
        //   position: "right",
        //   docsPluginId: 'main',
        // },
        {
          type: "html",
          position: "right",
          value:
            '<button id="custom-ask-ai-button" class="button button--primary">AI search</button>',
        },
      ],
    },

    footer: {
      logo: {
        alt: "Midnight Logo",
        src: "img/midnight-header-logo-dark.svg",
        width: 235,
        height: 50,
      },
      links: [
        {
          title: "Resources",
          items: [
            { label: "Midnight Foundation", href: "https://midnight.network/" },
            { label: "Dev Diaries", href: "/blog" },
            { label: "Glacier Drop", href: "https://www.midnight.gd/" },
            { label: "Careers", href: "https://midnight.network/careers" },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Cookie Policy",
              href:
                "https://45047878.fs1.hubspotusercontent-na1.net/hubfs/45047878/Midnight%20Foundation%20cookie-policy.pdf",
            },
            {
              label: "Privacy Policy",
              href:
                "https://45047878.fs1.hubspotusercontent-na1.net/hubfs/45047878/Midnight%20Foundation%20%20-%20Privacy%20Notice.pdf",
            },
            {
              label: "Terms and Conditions",
              href:
                "https://45047878.fs1.hubspotusercontent-na1.net/hubfs/45047878/Midnight%20Foundation%20-%20Website%20Terms%20of%20Use.pdf",
            },
          ],
        },
        {
          title: "Social",
          items: [
            {
              html: `<a href="https://www.youtube.com/channel/UCy3oZ64F3FOtjZ5sZGQNgkA" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><img src="/img/youtube.svg" alt="YouTube" /></a>`,
            },
            {
              html: `<a href="https://x.com/MidnightNtwrk" target="_blank" rel="noopener noreferrer" aria-label="X/Twitter"><img src="/img/x.svg" alt="X/Twitter" /></a>`,
            },
            {
              html: `<a href="https://discord.com/invite/midnightnetwork" target="_blank" rel="noopener noreferrer" aria-label="Discord"><img src="/img/discord.svg" alt="Discord" /></a>`,
            },
            {
              html: `<a href="https://www.linkedin.com/showcase/midnight-ntwrk/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><img src="/img/linkedin.svg" alt="LinkedIn" /></a>`,
            },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Input Output Global, Inc. All Rights Reserved.`,
    },

    colorMode: { defaultMode: "dark" },
    docs: { sidebar: { hideable: true } },
    prism: {
      theme: lightCodeTheme,
      darkTheme: darkCodeTheme,
      additionalLanguages: ["bash", "nix", "json", "json5", "yaml"],
    },
  },
};

module.exports = config;
