import type { Options } from "@docusaurus/preset-classic";
import type { Config } from "@docusaurus/types";
import { themes as prismThemes } from "prism-react-renderer";

const config: Config = {
  title: "PflanzenNah",
  tagline: "Dokumentation, Datenmodell und Betrieb",
  favicon: "img/favicon.svg",
  url: "https://403access.github.io",
  baseUrl: process.env.DOCUSAURUS_BASE_URL ?? "/docs/",
  organizationName: "403access",
  projectName: "pflanzen-nah",
  trailingSlash: true,
  onBrokenLinks: "throw",
  i18n: {
    defaultLocale: "de",
    locales: ["de"],
  },
  presets: [
    [
      "classic",
      {
        docs: {
          path: "./docs",
          routeBasePath: "/",
          sidebarPath: "./sidebars.ts",
          editUrl: "https://github.com/403access/pflanzen-nah/edit/main/docs/",
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Options,
    ],
  ],
  themeConfig: {
    image: "img/social-card.svg",
    navbar: {
      title: "PflanzenNah",
      logo: {
        alt: "PflanzenNah",
        src: "img/logo.svg",
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "docs",
          position: "left",
          label: "Dokumentation",
        },
        {
          href: "https://403access.github.io/pflanzen-nah/",
          label: "Zur App",
          position: "right",
        },
        {
          href: "https://github.com/403access/pflanzen-nah",
          label: "GitHub",
          position: "right",
        },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Projekt",
          items: [
            { label: "Zur App", href: "https://403access.github.io/pflanzen-nah/" },
            { label: "Quellenregister", href: "https://403access.github.io/pflanzen-nah/quellen/" },
            { label: "GitHub", href: "https://github.com/403access/pflanzen-nah" },
          ],
        },
        {
          title: "Dokumentation",
          items: [
            { label: "Projektbeschreibung", to: "/" },
            { label: "Features", to: "/features" },
            { label: "Architektur", to: "/technische-architektur" },
            { label: "Roadmap", to: "/roadmap-high-level" },
          ],
        },
        {
          title: "Rechtliches",
          items: [
            { label: "Rechtlicher Hinweis", to: "/rechtlicher-hinweis" },
            {
              label: "Datenlizenz",
              href: "https://github.com/403access/pflanzen-nah/blob/main/LICENSE-DATA",
            },
            {
              label: "Code-Lizenz",
              href: "https://github.com/403access/pflanzen-nah/blob/main/LICENSE",
            },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} PflanzenNah contributors. Kein medizinischer oder rechtlicher Rat.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ["bash", "json", "sql", "typescript"],
    },
    colorMode: {
      defaultMode: "light",
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
  },
};

export default config;
