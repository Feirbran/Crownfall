const { execSync } = require('child_process');
const https = require('https');

function getGitCredential() {
  const input = "protocol=https\nhost=github.com\n\n";
  const out = execSync('git credential fill', { input, encoding: 'utf8' });
  const lines = out.split('\n');
  let token = null;
  for (const line of lines) {
    if (line.startsWith('password=')) {
      token = line.slice('password='.length).trim();
    }
  }
  return token;
}

const token = getGitCredential();
console.log('Got token starting with:', token ? token.slice(0, 7) : 'null');

const req = https.request('https://api.github.com/user', {
  headers: {
    'User-Agent': 'Crownfall-App',
    'Authorization': `token ${token}`
  }
}, (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => {
    console.log('Status:', res.statusCode);
    console.log('OAuth Scopes:', res.headers['x-oauth-scopes']);
    try {
      const data = JSON.parse(body);
      console.log('Logged in as:', data.login);
    } catch(e) {
      console.log('Body:', body);
    }
  });
});
req.end();
