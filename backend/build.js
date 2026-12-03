// backend/build.js
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const rootDir = __dirname;
const outDir = path.join(rootDir, 'build');
const frontendDistDir = path.resolve(rootDir, '../frontend/dist');
const backendPublicDir = path.join(rootDir, 'public');

const dirsToCopy = ['config', 'controllers', 'middleware', 'models', 'routes', 'utils', 'data'];
const filesToCopy = ['server.js', 'package.json', 'package-lock.json'];

function checkJsSyntax(targetPath) {
  if (!fs.existsSync(targetPath)) return;
  const stat = fs.statSync(targetPath);
  if (stat.isDirectory()) {
    for (const entry of fs.readdirSync(targetPath)) {
      checkJsSyntax(path.join(targetPath, entry));
    }
  } else if (targetPath.endsWith('.js')) {
    execFileSync(process.execPath, ['-c', targetPath], { stdio: 'inherit' });
  }
}

// 1. Validate syntax of all backend JS files
checkJsSyntax(path.join(rootDir, 'server.js'));
for (const dir of dirsToCopy) {
  checkJsSyntax(path.join(rootDir, dir));
}

// 2. Copy frontend/dist into backend/public so `node server.js` serves the frontend
if (fs.existsSync(frontendDistDir)) {
  fs.rmSync(backendPublicDir, { recursive: true, force: true });
  fs.cpSync(frontendDistDir, backendPublicDir, { recursive: true });
  console.log('📦 Copied frontend/dist -> backend/public/');
} else {
  console.warn('⚠️ frontend/dist not found. Run `npm run build` in frontend first.');
}

// 3. Recreate build/ directory with production-ready backend + frontend public files
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

for (const file of filesToCopy) {
  const src = path.join(rootDir, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(outDir, file));
  }
}

for (const dir of [...dirsToCopy, 'public']) {
  const src = path.join(rootDir, dir);
  if (fs.existsSync(src)) {
    fs.cpSync(src, path.join(outDir, dir), { recursive: true });
  }
}

console.log('✅ Backend build completed -> backend/build/');
