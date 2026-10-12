const { execSync } = require('child_process');
const https = require('https');

function getGitCredential() {
  const input = "protocol=https\nhost=github.com\n\n";
  const out = execSync('git credential fill', { input, encoding: 'utf8' });
  const lines = out.split('\n');
  for (const line of lines) {
    if (line.startsWith('password=')) {
      return line.slice('password='.length).trim();
    }
  }
  return null;
}

const token = getGitCredential();

function get(path) {
  return new Promise((resolve) => {
    const req = https.request(`https://api.github.com${path}`, {
      headers: {
        'User-Agent': 'Crownfall-App',
        'Authorization': `token ${token}`,
        'Accept': 'application/vnd.github.inertia-preview+json'
      }
    }, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        resolve({ status: res.statusCode, body });
      });
    });
    req.end();
  });
}

async function run() {
  const r1 = await get('/users/Feirbran/projects');
  console.log('/users/Feirbran/projects:', r1.status, r1.body.slice(0, 300));

  const r2 = await get('/repos/Feirbran/Crownfall/projects');
  console.log('/repos/Feirbran/Crownfall/projects:', r2.status, r2.body.slice(0, 300));
}

run();
