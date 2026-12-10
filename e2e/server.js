// Builds the app into a fresh temp folder (clean data/ every run) and starts
// it on the port Playwright waits for.
const { execFileSync, spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'idcard-e2e-'));
const bin = path.join(dir, process.platform === 'win32' ? 'idcard.exe' : 'idcard');
execFileSync('go', ['build', '-o', bin, '.'], { cwd: path.join(__dirname, '..'), stdio: 'inherit' });
fs.writeFileSync(path.join(dir, 'config.json'), JSON.stringify({
  port: Number(process.env.E2E_PORT),
  export_dir: path.join(dir, 'exports'),
  open_browser: false,
}));

const app = spawn(bin, { cwd: dir, stdio: 'inherit' });
const stop = () => app.kill();
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
app.on('exit', (code) => {
  fs.rmSync(dir, { recursive: true, force: true });
  process.exit(code ?? 0);
});
