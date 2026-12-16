
const test = require("node:test");
const assert = require("node:assert");
const app = require("../src/app");

const PORT = 3001;

let server;

test.before(() => {
    server = app.listen(PORT);
});

test.after(() => {
    server.close();
});

test("GET / should return welcome message", async () => {
    const response = await fetch(`http://localhost:${PORT}/`);
    const data = await response.json();

    assert.strictEqual(response.status, 200);
    assert.strictEqual(data.message, "Welcome to DevOps Node API");
    assert.strictEqual(data.status, "success");
});

test("GET /health should return UP status", async () => {
    const response = await fetch(`http://localhost:${PORT}/health`);
    const data = await response.json();

    assert.strictEqual(response.status, 200);
    assert.strictEqual(data.status, "UP");
});

test("GET /api/info should return API information", async () => {
    const response = await fetch(`http://localhost:${PORT}/api/info`);
    const data = await response.json();

    assert.strictEqual(response.status, 200);
    assert.strictEqual(data.name, "DevOps Node API");
    assert.strictEqual(data.version, "1.0.0");
});


test("CI failure verification", () => {
    assert.strictEqual(1, 2);
});