import { lstat, realpath, rm } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

// O destino depende da localização deste script, nunca do cwd ou de argumentos externos.
const projectRoot = await realpath(
  fileURLToPath(new URL('../', import.meta.url)),
);
const outputDirectory = join(projectRoot, 'dist');

let info;
try {
  info = await lstat(outputDirectory);
} catch (error) {
  if (error?.code !== 'ENOENT') throw error;
}

if (info) {
  // Recusa symlinks/junctions e confirma o caminho real antes de remover recursivamente.
  if (
    !info.isDirectory() ||
    info.isSymbolicLink() ||
    relative(projectRoot, await realpath(outputDirectory)) !== 'dist'
  ) {
    throw new Error(
      'Limpeza recusada: dist precisa ser um diretório local do projeto.',
    );
  }
  await rm(outputDirectory, { recursive: true, force: true, maxRetries: 3 });
}
