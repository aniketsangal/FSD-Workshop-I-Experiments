const http = require('http');

const PORT = process.env.PORT || 3000;

// In-memory student records (reset when server stops)
let students = [{ id: 1, name: 'Aarav', age: 20 }];

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
    });
    req.on('end', () => {
      if (!raw.trim()) {
        return reject(new Error('Request body is empty'));
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const method = req.method;
  const pathname = new URL(req.url, `http://localhost:${PORT}`).pathname;

  // GET /students
  if (method === 'GET' && pathname === '/students') {
    return sendJson(res, 200, students);
  }

  // POST /students
  if (method === 'POST' && pathname === '/students') {
    try {
      const body = await readJsonBody(req);
      if (
        typeof body.name !== 'string' ||
        !body.name.trim() ||
        typeof body.age !== 'number' ||
        Number.isNaN(body.age) ||
        body.age <= 0
      ) {
        return sendJson(res, 400, {
          error: 'Please provide a valid name (string) and age (positive number)',
        });
      }

      const newStudent = {
        id: Date.now(),
        name: body.name.trim(),
        age: body.age,
      };
      students.push(newStudent);
      return sendJson(res, 201, newStudent);
    } catch (error) {
      return sendJson(res, 400, { error: error.message });
    }
  }

  // Match /students/:id
  const idMatch = pathname.match(/^\/students\/(\d+)$/);
  if (idMatch) {
    const id = Number(idMatch[1]);
    const index = students.findIndex((s) => s.id === id);

    // PUT /students/:id
    if (method === 'PUT') {
      if (index === -1) {
        return sendJson(res, 404, { error: 'Student not found' });
      }
      try {
        const body = await readJsonBody(req);
        if (
          body.name !== undefined &&
          (typeof body.name !== 'string' || !body.name.trim())
        ) {
          return sendJson(res, 400, { error: 'Invalid name' });
        }
        if (
          body.age !== undefined &&
          (typeof body.age !== 'number' || Number.isNaN(body.age) || body.age <= 0)
        ) {
          return sendJson(res, 400, { error: 'Invalid age' });
        }

        students[index] = {
          ...students[index],
          ...(body.name !== undefined ? { name: body.name.trim() } : {}),
          ...(body.age !== undefined ? { age: body.age } : {}),
        };
        return sendJson(res, 200, students[index]);
      } catch (error) {
        return sendJson(res, 400, { error: error.message });
      }
    }

    // DELETE /students/:id
    if (method === 'DELETE') {
      if (index === -1) {
        return sendJson(res, 404, { error: 'Student not found' });
      }
      students.splice(index, 1);
      return sendJson(res, 200, { message: 'Student deleted' });
    }
  }

  // Fallback for unrecognized routes
  return sendJson(res, 404, { error: 'Route not found' });
});

server.listen(PORT, () => {
  console.log(`CRUD routing server running at http://localhost:${PORT}`);
});
