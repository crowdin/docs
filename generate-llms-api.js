/**
 * Build-time script: generates AI-agent-ready API spec index and per-route
 * text files from the 4 OpenAPI YAMLs, following llms.txt-style plain text.
 *
 * Output:
 *   public/_llms-txt/api/api.txt                     — main index with links to spec indexes
 *   public/_llms-txt/api/{specId}.txt                — per-spec index (e.g. crowdin/file-based.txt)
 *   public/_llms-txt/api/{specId}/{operationId}.txt  — one .txt file per API route
 */

import SwaggerParser from '@apidevtools/swagger-parser';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SPECS_DIR = path.join(ROOT, 'src', 'assets', 'api');
const OUT_DIR = path.join(ROOT, 'public', '_llms-txt', 'api');

// Match astro.config.mjs site resolution so generated links are absolute.
const SITE = (
  process.env.SITE ||
  (process.env.VERCEL_ENV === 'production' && process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'https://support.crowdin.com')
).replace(/\/$/, '');
const API_BASE = `${SITE}/_llms-txt/api`;

const SPECS = [
  { specId: 'crowdin/file-based', name: 'Crowdin API (file-based)', page: '/developer/api/v2/' },
  { specId: 'crowdin/string-based', name: 'Crowdin API (string-based)', page: '/developer/api/v2/string-based/' },
  { specId: 'enterprise/file-based', name: 'Crowdin Enterprise API (file-based)', page: '/developer/enterprise/api/v2/' },
  { specId: 'enterprise/string-based', name: 'Crowdin Enterprise API (string-based)', page: '/developer/enterprise/api/v2/string-based/' },
];

const HTTP_METHODS = ['get', 'post', 'put', 'patch', 'delete'];
const SUCCESS_STATUSES = ['200', '201', '202', '204'];

/** JSON.stringify that replaces circular refs so schemas can be serialized. */
function schemaToJson(schema) {
  const seen = new WeakSet();
  return JSON.stringify(schema, (_key, value) => {
    if (value && typeof value === 'object') {
      if (seen.has(value)) return '[Ref]';
      seen.add(value);
    }
    return value;
  }, 2);
}

function operationToText({ method, path: pathTemplate, operation }, specName) {
  const parts = [`# ${operation.operationId}`, '', `> ${specName}`, `> ${method} ${pathTemplate}`, ''];

  if (operation.description) {
    parts.push(operation.description.trim(), '');
  }

  if (operation.parameters?.length) {
    parts.push('## Parameters', '');
    for (const p of operation.parameters) {
      parts.push(`- ${p.name} (${p.in}): ${p.schema?.type ?? 'string'}${p.required ? ' (required)' : ''}`);
      if (p.description) parts.push(`  ${p.description}`);
    }
    parts.push('');
  }

  const bodySchema = operation.requestBody?.content?.['application/json']?.schema;
  if (bodySchema) {
    parts.push('## Request body', '', schemaToJson(bodySchema), '');
  }

  const responses = SUCCESS_STATUSES
    .map((status) => ({ status, schema: operation.responses?.[status]?.content?.['application/json']?.schema }))
    .filter(({ schema }) => schema);
  if (responses.length) {
    parts.push('## Response schema', '');
    for (const { status, schema } of responses) {
      parts.push(`${status}:`, ...schemaToJson(schema).split('\n').map((line) => '  ' + line), '');
    }
  }

  return parts.join('\n');
}

/**
 * The specs link with Redoc anchors such as `#operation/api.projects.getMany`, which lead nowhere in a .txt file.
 * Operation links point to the operation's .txt file; anything else to the reference page.
 */
function resolveLinks(text, { specId, page }, operationIds) {
  return text.replace(/\]\((#[^)\s]+)\)/g, (match, hash) => {
    const operationId = hash.match(/^#(?:tag\/[^/]+\/)?operation\/(.+)$/)?.[1];
    const url = operationIds.has(operationId) ? `${API_BASE}/${specId}/${operationId}.txt` : `${SITE}${page}${hash}`;
    return `](${url})`;
  });
}

async function processSpec(spec) {
  const api = await SwaggerParser.dereference(path.join(SPECS_DIR, `${spec.specId}.yml`));

  const operations = Object.entries(api.paths ?? {}).flatMap(([pathTemplate, pathItem]) =>
    HTTP_METHODS
      .filter((method) => pathItem?.[method]?.operationId)
      .map((method) => ({ method: method.toUpperCase(), path: pathTemplate, operation: pathItem[method] })),
  );
  const operationIds = new Set(operations.map(({ operation }) => operation.operationId));

  const specDir = path.join(OUT_DIR, spec.specId);
  fs.mkdirSync(specDir, { recursive: true });
  for (const op of operations) {
    const text = resolveLinks(operationToText(op, spec.name), spec, operationIds);
    fs.writeFileSync(path.join(specDir, `${op.operation.operationId}.txt`), text.trimEnd() + '\n', 'utf8');
  }

  const index = [
    `# ${spec.name}`,
    '',
    `> Per-endpoint API spec for \`${spec.specId}\`. One .txt file per route.`,
    '',
    ...operations.map(({ operation: { operationId, summary } }) =>
      `- [${operationId}](${API_BASE}/${spec.specId}/${operationId}.txt) - ${summary || operationId}`),
  ];
  fs.writeFileSync(path.join(OUT_DIR, `${spec.specId}.txt`), index.join('\n') + '\n', 'utf8');

  return operations.length;
}

async function main() {
  let total = 0;
  for (const spec of SPECS) {
    total += await processSpec(spec);
  }

  const mainIndex = [
    '# Crowdin API',
    '',
    '> Per-endpoint API specs (v2) for the Crowdin API and the Crowdin Enterprise API. Each spec has its own index with operations for that API. Open a spec index to find an operation by operationId or METHOD:path, then open the linked .txt file for that route.',
    '',
    '## API specs',
    '',
    ...SPECS.map(({ specId, name }) => `- [${name}](${API_BASE}/${specId}.txt): index and per-route files.`),
  ];
  fs.writeFileSync(path.join(OUT_DIR, 'api.txt'), mainIndex.join('\n') + '\n', 'utf8');

  console.log(`Generated main api.txt, ${SPECS.length} spec index .txt files, and ${total} per-route .txt files at ${OUT_DIR}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
