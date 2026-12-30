import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

/** cria a pasta de destino: `report/` é ignorada pelo git e não existe num clone limpo */
export function ensureParentDir(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
}

export function writeOutput(path: string, content: string): void {
  ensureParentDir(path);
  writeFileSync(path, content);
}
