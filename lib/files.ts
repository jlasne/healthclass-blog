import 'server-only';
// The files the server reads while the site runs (letters, resources, newsletter issues, share image fonts and cats).
// The disk first (a computer, a Node server), else the pack built into the server (Cloudflare Workers have no disk).
// Paths are relative to the project root, with forward slashes. The pack: scripts/build-files.mjs.
import fs from 'node:fs';
import path from 'node:path';
import pack from './files.generated.json';

const packed = pack as Record<string, string>;
const root = process.cwd();
const clean = (rel: string) => rel.replace(/\\/g, '/').replace(/^\.?\/+|\/+$/g, '');
const onDisk = (rel: string) => {
  try {
    return fs.existsSync(path.join(root, rel));
  } catch {
    return false;
  }
};

/** Is there a folder or a file at this path? */
export function exists(rel: string): boolean {
  const r = clean(rel);
  return onDisk(r) || r in packed || Object.keys(packed).some((k) => k.startsWith(`${r}/`));
}

/** The names directly inside a folder (files and sub-folders), sorted. */
export function list(rel: string): string[] {
  const r = clean(rel);
  if (onDisk(r)) return fs.readdirSync(path.join(root, r)).sort();
  const names = new Set<string>();
  for (const k of Object.keys(packed)) if (k.startsWith(`${r}/`)) names.add(k.slice(r.length + 1).split('/')[0]);
  return [...names].sort();
}

/** A file's bytes. */
export function readBytes(rel: string): Buffer {
  const r = clean(rel);
  if (onDisk(r)) return fs.readFileSync(path.join(root, r));
  const v = packed[r];
  if (v === undefined) throw new Error(`File not found: ${r}`);
  return v.startsWith('base64:') ? Buffer.from(v.slice(7), 'base64') : Buffer.from(v, 'utf8');
}

/** A text file. */
export function readText(rel: string): string {
  const r = clean(rel);
  if (onDisk(r)) return fs.readFileSync(path.join(root, r), 'utf8');
  const v = packed[r];
  if (v === undefined) throw new Error(`File not found: ${r}`);
  return v;
}
