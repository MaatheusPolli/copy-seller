import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { writeOutput } from '../../apps/cli/src/output';

describe('writeOutput', () => {
  let dir: string;
  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'copy-seller-'));
  });
  afterEach(() => rmSync(dir, { recursive: true, force: true }));

  it('cria as pastas que faltam antes de gravar (report/ não existe num clone limpo)', () => {
    const path = join(dir, 'report', 'sub', 'eval.md');
    writeOutput(path, '# relatório');
    expect(readFileSync(path, 'utf8')).toBe('# relatório');
  });

  it('sobrescreve um arquivo em pasta que já existe', () => {
    const path = join(dir, 'saida.csv');
    writeOutput(path, 'a');
    writeOutput(path, 'b');
    expect(readFileSync(path, 'utf8')).toBe('b');
  });
});
