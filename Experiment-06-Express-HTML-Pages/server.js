import express from 'express';
import { readFile } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3000;
const app = express();

async function sendHtmlPage(fileName, res) {
  try {
    const filePath = path.join(__dirname, 'public', fileName);
    const content = await readFile(filePath, 'utf-8');
    res.status(200).type('html').send(content);
  } catch (error) {
    console.error(`Failed to read ${fileName}:`, error.message);
    res.status(500).type('html').send('<h1>500 - Internal Server Error</h1>');
  }
}

app.get('/', (req, res) => sendHtmlPage('index.html', res));
app.get('/about', (req, res) => sendHtmlPage('about.html', res));
app.get('/contact', (req, res) => sendHtmlPage('contact.html', res));

// Fallback for unknown routes
app.use((req, res) => {
  res
    .status(404)
    .type('html')
    .send('<!doctype html><html><head><title>404 - Not Found</title></head><body><h1>Page not found</h1><p>Return to <a href="/">Home Page</a>.</p></body></html>');
});

app.listen(PORT, () => {
  console.log(`Express server running at http://localhost:${PORT}`);
});
