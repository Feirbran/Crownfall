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

const req = https.request('https://api.github.com/repos/Feirbran/Crownfall/issues?state=all&per_page=100', {
  headers: {
    'User-Agent': 'Crownfall-App',
    'Authorization': `token ${token}`
  }
}, (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => {
    const data = JSON.parse(body);
    console.log(`Fetched ${data.length} issues:`);
    data.forEach(i => console.log(`#${i.number} [${i.state}]: ${i.title}`));
  });
});
req.end();
