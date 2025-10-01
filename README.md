# vuln-demo-js

Demo Node.js/Express project for educational purpose: showing common issues (error leakage, hardcoded secrets, unsafe deserialization)
and their fixes.

Files:
- app_vuln.js  -- vulnerable demo (for screenshots)
- app_fixed.js -- fixed demo (what to use in PR)
- package.json
- .env.example

Install and run:

```bash
npm install

npm run start:vuln

curl http://localhost:3000/
curl http://localhost:3000/boom

curl -X POST -H "Content-Type: text/plain" --data '{ "a": 1 }' http://localhost:3000/load

npm run start:fixed
curl -X POST -H "Content-Type: application/json" -d '{"a":1}' http://localhost:3000/load
```

**Important:** app_vuln.js deliberately contains insecure code for demo only. Do NOT deploy it publicly.

What to screenshot for your report:
1. app_vuln.js lines with hardcoded secret and eval usage.
2. Browser/terminal showing stack trace from /boom when running vulnerable version.
3. app_fixed.js lines with secure handling (process.env, bodyParser.json, error handler).
4. Pull request page showing fixes (after you push to GitHub).
