const { execSync } = require('child_process');
const https = require('https');

const input = 'protocol=https\nhost=github.com\n\n';
const out = execSync('git credential fill', { input, encoding: 'utf8' });
let token = null;
for (const line of out.split('\n')) {
  if (line.startsWith('password=')) token = line.slice('password='.length).trim();
}

const query = JSON.stringify({
  query: `query {
    user(login: "Feirbran") {
      projectV2(number: 1) {
        id
        title
        url
        fields(first: 20) {
          nodes {
            ... on ProjectV2FieldCommon {
              id
              name
            }
          }
        }
      }
    }
  }`
});

const req = https.request('https://api.github.com/graphql', {
  method: 'POST',
  headers: {
    'User-Agent': 'Crownfall',
    'Authorization': `bearer ${token}`,
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(query)
  }
}, (res) => {
  let b = '';
  res.on('data', c => b += c);
  res.on('end', () => console.log('STATUS:', res.statusCode, 'RES:', b));
});
req.write(query);
req.end();
