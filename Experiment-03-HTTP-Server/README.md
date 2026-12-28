# Experiment 3: Creating a Basic HTTP Server Using Node.js

## Aim
To create a basic HTTP server using Node.js `http.createServer()` that responds with `"Hello World"` along with appropriate response headers and HTTP status code.

## Objectives
- Explain client-server communication over HTTP.
- Create an HTTP server using the built-in `http` module.
- Return status code `200`, `Content-Type`, and custom response headers.

## Files
- `server.js` — Basic Node.js HTTP server listening on port `3000`.
- `package.json` — Node.js project manifest.

## Steps to Run
```bash
cd Experiment-03-HTTP-Server
node server.js
```
Open `http://localhost:3000` in a browser or Postman, or run:
```bash
curl -i http://localhost:3000
```

## Expected Output
**Terminal:**
```text
Server running at http://localhost:3000
```

**Browser / Postman / `curl -i`:**
```text
HTTP/1.1 200 OK
Content-Type: text/plain; charset=utf-8
X-Workshop: FSD-Workshop-I

Hello World
```

## Result
Successfully created a Node.js HTTP server returning `200 OK`, `Content-Type: text/plain; charset=utf-8`, custom header `X-Workshop: FSD-Workshop-I`, and response body `Hello World`.

## Screenshot
Save the terminal and browser/Postman output screenshot as `../output/Experiment-03.png`.
