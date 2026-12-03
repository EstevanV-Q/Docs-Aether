// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import celGrammar from './grammars/cel.tmLanguage.json';

/** @satisfies {import('@astrojs/starlight/types').StarlightUserConfig['locales']} */
export const locales = {
	root: { label: 'English', lang: 'en' },
	es: { label: 'Español', lang: 'es' },
};

/* Netlify preview deployments. */
const NETLIFY_PREVIEW_SITE = process.env.CONTEXT !== 'production' && process.env.DEPLOY_PRIME_URL;

/* Vercel preview deployments. Production keeps the public docs domain. */
const VERCEL_PREVIEW_SITE =
	process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_URL
		? `https://${process.env.VERCEL_URL}`
		: undefined;

const site = NETLIFY_PREVIEW_SITE || VERCEL_PREVIEW_SITE || 'https://docs.aetherpanel.es/';

export default defineConfig({
	site,
	trailingSlash: 'always',
	integrations: [
		starlight({
			title: 'Aether Panel',
			logo: {
				src: '/src/assets/aether-logo.png',
				alt: 'Aether Panel',
			},
			favicon: '/favicon.png',
			customCss: ['./src/styles/custom.css'],
			lastUpdated: true,
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/Aether-Panel/Panel' }],
			locales,
			sidebar: [
				{
					label: 'Start Here',
					translations: { es: 'Empieza aquí' },
					items: [
						'index',
						'general/getting-started',
						'general/concepts',
						'general/usages',
						'general/faq',
					],
				},
				{
					label: 'Setup',
					translations: { es: 'Instalación' },
					items: [
						'setup/installation',
						'setup/troubleshooting',
						'docker',
						'docker/quick-reference',
						'docker/socket-permissions',
					],
				},
				{
					label: 'Features',
					translations: { es: 'Funcionalidades' },
					items: [
						{ slug: 'features', label: 'Overview', translations: { es: 'Resumen' } },
						'features/server-statistics',
						'features/server-settings',
						'features/server-properties',
						'features/game-versions',
						'features/modpacks-and-plugins',
						'features/world-map',
						'features/scheduled-tasks',
						'features/backups',
						'features/file-history',
						'features/crash-reports',
						'features/server-notifications',
						'features/subdomains',
						'features/github',
						'features/ai-assistant',
						'features/ai-agent',
						'features/cloning',
						'features/sub-servers',
						'features/server-transfers',
						'features/dashboard-and-nodes',
						'features/activity-and-access-log',
						'features/database-hosts',
						'features/panel-settings',
						'features/templates',
						'features/panel-updates',
						'features/provisioning-and-sso',
					],
				},
				{
					label: 'Integrations',
					translations: { es: 'Integraciones' },
					items: [
						'general/uptime',
						'general/license',
						'general/email',
						'general/discord',
						'general/turnstile',
						'general/conditions-cel',
						'general/files-compression',
					],
				},
				{
					label: 'Security',
					translations: { es: 'Seguridad' },
					items: ['general/security', 'general/scopes-reference', 'general/security-unshare'],
				},
				{
					label: 'Reference',
					translations: { es: 'Referencia' },
					items: [
						'reference/api-reference',
						'reference/cli-commands',
						'reference/extensions',
						{
							label: 'HTTP API',
							translations: { es: 'API HTTP' },
							items: [
								'reference/api/conventions',
								'reference/api/authentication',
								'reference/api/servers',
								'reference/api/server-content',
								'reference/api/accounts',
								'reference/api/panel-admin',
								'reference/api/provisioning',
								'reference/api/external-transfer',
								'reference/api/daemon',
							],
						},
					],
				},
				{
					label: 'Backend',
					translations: { es: 'Backend' },
					items: [
						'backend/overview',
						'backend/configuration',
						'backend/database',
						'backend/servers',
						'backend/api-layer',
						'backend/operations',
						'backend/cli',
						'backend/websocket',
						'backend/security',
						'backend/remaining-packages',
						'backend/services',
						'backend/rcon-telnet',
						'backend/process-metrics',
						'backend/ai-toolkit',
					],
				},
				{
					label: 'Frontend',
					translations: { es: 'Frontend' },
					items: [
						'frontend/architecture',
						'frontend/endpoints',
						'frontend/components',
						'frontend/ai',
						'frontend/translations',
						'frontend/pages',
						'frontend/components-detailed',
						'frontend/ai-detailed',
					],
				},
				{
					label: 'Legal',
					translations: { es: 'Legal' },
					items: ['general/terms', 'general/privacy'],
				},
				{
					label: 'Credits',
					translations: { es: 'Créditos' },
					items: ['acknowledgements'],
				},
			],
			expressiveCode: { shiki: { langs: [celGrammar] } },
			plugins: process.env.CHECK_LINKS
				? [
						starlightLinksValidator({
							errorOnFallbackPages: false,
							// The home page links to the other language on purpose.
							errorOnInconsistentLocale: false,
						}),
					]
				: [],
		}),
	],
});
