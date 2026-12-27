// tools/cuaderno-hook.mjs - Claude Code SessionStart hook (matcher "compact"): re-injects the API notebook after compaction
// usage in the user settings: node <repo>/tools/cuaderno-hook.mjs <STARCCM_MCP_CUADERNO folder>
// The server names the file after the folder the session started in, which Claude Code passes as CLAUDE_PROJECT_DIR;
// the cwd in the hook input is where the session is now, so after a cd only the first one finds the file.
import { readFileSync } from 'node:fs';
import { notebookPath } from '../lib/cuaderno-ruta.mjs';
const dir = process.argv[2];
let input = '', cwd;
for await (const c of process.stdin) input += c;
try { ({ cwd } = JSON.parse(input)); } catch {}
for (const d of [process.env.CLAUDE_PROJECT_DIR, cwd]) {
  if (!d) continue;
  let t = '';
  try { t = readFileSync(notebookPath(dir, d), 'utf8').trim(); } catch {}
  if (t) { process.stdout.write('API already looked up in this session; call get_doc only if you need the detail.\n' + t + '\n'); break; }
}
