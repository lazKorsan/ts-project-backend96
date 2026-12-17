const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

function findProjectRoot(startDir) {
    let dir = startDir;
    while (!fs.existsSync(path.join(dir, 'package.json'))) {
        const parent = path.dirname(dir);
        if (parent === dir) throw new Error('package.json bulunamadı');
        dir = parent;
    }
    return dir;
}

// __dirname CommonJS'de doğrudan mevcut dosyanın klasör yolunu verir
const projectRoot = findProjectRoot(__dirname);
const tagName = '@US012TC02_ATID_get_get';
const slowMoMs = 500;

console.log(`🚀 Yavaş mod başlatılıyor (slowMo=${slowMoMs}ms)...\n`);

// npx yerine işletim sistemine uygun komutu seçiyoruz (Windows için npx.cmd)
const npxCmd = process.platform === 'win32' ? 'npx.cmd' : 'npx';

const child = spawn(
    npxCmd,
    ['cucumber-js', '--tags', tagName],
    {
        cwd: projectRoot,
        env: { ...process.env, SLOW_MO: String(slowMoMs) },
        stdio: 'inherit', // Cucumber'ın canlı ve renkli çıktılarını doğrudan terminale basar
        shell: true       // Windows/Mac uyumluluğu için
    }
);

child.on('error', (error) => {
    console.error(`\n❌ Başlatma hatası: ${error.message}`);
    process.exit(1);
});

child.on('close', (code) => {
    if (code !== 0) {
        console.error(`\n❌ Test başarısız (Çıkış kodu: ${code})`);
        process.exit(code || 1);
    } else {
        console.log(`\n✅ Test tamamlandı!`);
    }
});