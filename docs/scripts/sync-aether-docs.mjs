/**
 * Import the Aether Panel documentation (`Aether-docs/`) into the Starlight
 * content collection (`docs/src/content/docs/`).
 *
 * The source documents are plain Markdown files with no frontmatter, numeric
 * file name prefixes, `README.md` index pages and relative links to other
 * Markdown files. This script:
 *
 * - copies the `en` and `es` trees into the default and Spanish locales;
 * - renames files to clean slugs (`01-installation.md` → `installation.md`,
 *   `README.md` → `index.md`, …);
 * - adds the Starlight frontmatter (`title`, and `description` when available);
 * - rewrites relative Markdown links to absolute, locale-aware routes.
 *
 * Run it with `pnpm --filter starlight-docs sync-docs` after editing
 * `Aether-docs/`.
 */
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const docsDir = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const repoRoot = path.resolve(docsDir, '..');
const sourceRoot = path.join(repoRoot, 'Aether-docs');
const contentRoot = path.join(docsDir, 'src', 'content', 'docs');

/** Locales exported by the source documentation. */
const locales = [
	{ dir: 'en', prefix: '' },
	{ dir: 'es', prefix: 'es' },
];

/** Files that need a slug different from their original name. */
const renamedFiles = new Map([
	['README.md', 'index.md'],
	['README.docker.md', 'index.md'],
	['DOCKER-QUICKREF.md', 'quick-reference.md'],
	['DOCKER-SUDO-FIX.md', 'socket-permissions.md'],
]);

/** Rename a path relative to a locale root to its clean Starlight slug. */
function renameRelativePath(relativePath) {
	const segments = relativePath.split('/');
	const file = segments.pop();
	if (!file) throw new Error(`Invalid path: ${relativePath}`);
	const renamed = renamedFiles.get(file) ?? file.replace(/^\d+-/, '');
	segments.push(renamed);
	return segments.join('/');
}

/** Convert a renamed path (`setup/installation.md`) to a route (`setup/installation`). */
function pathToRoute(relativePath) {
	const withoutExtension = relativePath.replace(/\.md$/i, '');
	if (withoutExtension === 'index') return '';
	if (withoutExtension.endsWith('/index')) {
		return withoutExtension.slice(0, -'/index'.length);
	}
	return withoutExtension;
}

/** Build the absolute site route for a document. */
function routeFor(locale, relativePath) {
	const route = pathToRoute(renameRelativePath(relativePath));
	if (locale === 'en') return route ? `/${route}/` : '/';
	return route ? `/${locale}/${route}/` : `/${locale}/`;
}

/** Extract the page title from the leading level-one heading. */
function extractTitle(markdown, file) {
	const match = /^#\s+(.+?)\s*$/m.exec(markdown);
	if (!match) throw new Error(`No level-one heading found in ${file}`);
	return match[1].replace(/`/g, '').trim();
}

/** Remove the leading level-one heading from the page body. */
function stripTitle(markdown) {
	return markdown.replace(/^#\s+.+?\r?\n(?:[ \t]*\r?\n)?/, '');
}

/** Build a short plain-text description from the first paragraph of the body. */
function extractDescription(body) {
	for (const block of body.split(/\r?\n[ \t]*\r?\n/)) {
		const paragraph = block.trim();
		if (!paragraph) continue;
		if (/^(?:#|\||>|<|[-*+]\s|\d+[.)]\s|```|~~~)/.test(paragraph)) continue;
		const text = paragraph
			.replace(/\r?\n/g, ' ')
			.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
			.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
			.replace(/[`*_~]/g, '')
			.replace(/\s+/g, ' ')
			.trim();
		if (!text) continue;
		if (text.length <= 160) return text;
		const shortened = text.slice(0, 157);
		const lastSpace = shortened.lastIndexOf(' ');
		return `${shortened.slice(0, lastSpace > 0 ? lastSpace : 157)}…`;
	}
	return undefined;
}

/** Rewrite links in a chunk of Markdown that is not inside inline code. */
function rewriteLinks(chunk, sourceFile) {
	return chunk.replace(/(?<!!)\[([^\]]*)\]\(([^)\s]+)\)/g, (full, text, target) => {
		if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(target)) return full;
		const [pathname, anchor] = target.split('#', 2);
		if (!pathname || !/\.md$/i.test(pathname)) return full;
		if (/^[a-z][a-z\d+.-]*:/i.test(pathname)) return full;

		const sourceRelative = path.relative(sourceRoot, sourceFile).split(path.sep).join('/');
		const resolved = path.posix.normalize(
			path.posix.join(path.posix.dirname(sourceRelative), pathname)
		);
		const match = /^(en|es)\/(.+)$/.exec(resolved);
		// Links pointing outside the documentation (for example into the app
		// repository) are unwrapped so they don’t become broken site links.
		if (!match) return text;

		const [, locale, relativePath] = match;
		const route = routeFor(locale, relativePath);
		const suffix = anchor ? `#${anchor}` : '';
		return `[${text}](${route}${suffix})`;
	});
}

/** Rewrite Markdown links while ignoring fenced code blocks and inline code. */
function rewriteMarkdownLinks(markdown, sourceFile) {
	const lines = markdown.split('\n');
	let fence;
	for (const [index, line] of lines.entries()) {
		const fenceMatch = /^\s*(`{3,}|~{3,})/.exec(line);
		if (fenceMatch) {
			const marker = fenceMatch[1][0];
			if (!fence) fence = marker;
			else if (fence === marker) fence = undefined;
			continue;
		}
		if (fence) continue;
		lines[index] = rewriteInlineCodeAware(line, sourceFile);
	}
	return lines.join('\n');
}

/**
 * Apply link rewriting only to the parts of a line outside inline code spans.
 * Code spans are swapped for placeholders first so that links whose text
 * contains backticks (for example ``[`docs/es`](../es/README.md)``) are still
 * rewritten.
 */
function rewriteInlineCodeAware(line, sourceFile) {
	const codeSpans = [];
	let protectedLine = '';
	let cursor = 0;
	while (cursor < line.length) {
		const start = line.indexOf('`', cursor);
		if (start === -1) {
			protectedLine += line.slice(cursor);
			break;
		}
		protectedLine += line.slice(cursor, start);
		let runLength = 1;
		while (line[start + runLength] === '`') runLength++;
		const marker = '`'.repeat(runLength);
		const end = line.indexOf(marker, start + runLength);
		if (end === -1) {
			protectedLine += line.slice(start);
			break;
		}
		const placeholder = `\uE000code${codeSpans.length}\uE001`;
		codeSpans.push(line.slice(start, end + runLength));
		protectedLine += placeholder;
		cursor = end + runLength;
	}
	const rewritten = rewriteLinks(protectedLine, sourceFile);
	return rewritten.replace(/\uE000code(\d+)\uE001/g, (_, index) => codeSpans[Number(index)]);
}

/** Recursively list Markdown files under a directory. */
async function listMarkdownFiles(directory) {
	const entries = await readdir(directory, { withFileTypes: true });
	const files = [];
	for (const entry of entries) {
		const entryPath = path.join(directory, entry.name);
		if (entry.isDirectory()) files.push(...(await listMarkdownFiles(entryPath)));
		else if (entry.isFile() && /\.md$/i.test(entry.name)) files.push(entryPath);
	}
	return files;
}

async function importLocale(locale) {
	const localeRoot = path.join(sourceRoot, locale.dir);
	const files = await listMarkdownFiles(localeRoot);
	for (const file of files) {
		const relativePath = path.relative(localeRoot, file).split(path.sep).join('/');
		const destination = path.join(contentRoot, locale.prefix, renameRelativePath(relativePath));
		const raw = (await readFile(file, 'utf8')).replace(/\r\n/g, '\n');
		const title = extractTitle(raw, file);
		const body = rewriteMarkdownLinks(stripTitle(raw), file).trimStart();
		const description = extractDescription(body);
		const frontmatter = [
			'---',
			`title: ${JSON.stringify(title)}`,
			...(description ? [`description: ${JSON.stringify(description)}`] : []),
			'---',
			'',
			'',
		].join('\n');
		await mkdir(path.dirname(destination), { recursive: true });
		await writeFile(destination, `${frontmatter}${body.trimEnd()}\n`, 'utf8');
	}
	console.log(`Imported ${files.length} ${locale.dir} pages.`);
}

/** Write the custom 404 pages used by Starlight. */
async function writeNotFoundPages() {
	const pages = [
		{
			file: path.join(contentRoot, '404.md'),
			frontmatter: [
				'---',
				'title: Page not found',
				'template: splash',
				'editUrl: false',
				'lastUpdated: false',
				'hero:',
				"  title: '404'",
				"  tagline: <strong>We couldn't find that page.</strong> Check the URL or try using the search bar.",
				'  actions:',
				'    - text: Go home',
				'      icon: right-arrow',
				'      link: /',
				'      variant: primary',
				'---',
				'',
			].join('\n'),
		},
		{
			file: path.join(contentRoot, 'es', '404.md'),
			frontmatter: [
				'---',
				'title: Página no encontrada',
				'template: splash',
				'editUrl: false',
				'lastUpdated: false',
				'hero:',
				"  title: '404'",
				'  tagline: <strong>No encontramos esa página.</strong> Revisa la URL o usa el buscador.',
				'  actions:',
				'    - text: Ir al inicio',
				'      icon: right-arrow',
				'      link: /es/',
				'      variant: primary',
				'---',
				'',
			].join('\n'),
		},
	];
	for (const page of pages) {
		await mkdir(path.dirname(page.file), { recursive: true });
		await writeFile(page.file, page.frontmatter, 'utf8');
	}
}

await rm(contentRoot, { recursive: true, force: true });
await mkdir(contentRoot, { recursive: true });
for (const locale of locales) await importLocale(locale);
await writeNotFoundPages();
console.log(`Aether documentation synced into ${path.relative(repoRoot, contentRoot)}.`);
