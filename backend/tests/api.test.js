process.env.NODE_ENV = "test";
process.env.JWT_SECRET = "test-secret-for-unit-tests";

const test = require("node:test");
const assert = require("node:assert/strict");
const { Readable, PassThrough } = require("node:stream");
const bcrypt = require("bcryptjs");

const { createApp } = require("../src/app");
const { signToken, verifyToken } = require("../src/utils/jwt");

function makeRequest(app, method, path, { body, headers = {} } = {}) {
    return new Promise((resolve, reject) => {
        const rawBody = body ? JSON.stringify(body) : "";
        const req = new Readable({
            read() {
                if (rawBody) this.push(rawBody);
                this.push(null);
            },
        });
        req.url = path;
        req.method = method;
        req.headers = {
            host: "127.0.0.1",
            ...(rawBody ? { "content-type": "application/json", "content-length": String(Buffer.byteLength(rawBody)) } : {}),
            ...Object.fromEntries(Object.entries(headers).map(([k, v]) => [k.toLowerCase(), v])),
        };
        const socket = new PassThrough();
        socket.remoteAddress = "127.0.0.1";
        req.socket = socket;
        req.connection = socket;

        const chunks = [];
        const resHeaders = {};
        const res = {
            statusCode: 200,
            setHeader(name, value) { resHeaders[name.toLowerCase()] = value; },
            getHeader(name) { return resHeaders[name.toLowerCase()]; },
            removeHeader(name) { delete resHeaders[name.toLowerCase()]; },
            writeHead(code, hdrs = {}) {
                this.statusCode = code;
                Object.entries(hdrs).forEach(([k, v]) => { resHeaders[k.toLowerCase()] = v; });
                return this;
            },
            write(chunk) {
                if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk)));
                return true;
            },
            end(chunk) {
                if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk)));
                const raw = Buffer.concat(chunks).toString("utf8");
                let parsed = raw;
                try { parsed = JSON.parse(raw); } catch { /* plain text */ }
                resolve({ status: this.statusCode, headers: resHeaders, body: parsed });
            },
            on() {},
            once() {},
            emit() {},
        };

        app.handle(req, res, (err) => {
            if (err) reject(err);
            else res.end();
        });
    });
}

function createMockStores() {
    const holdings = [];
    const positions = [
        { _id: "p1", product: "CNC", name: "EVEREADY", qty: 2, avg: 312, price: 308, net: "-1.14%", day: "-1.24%", isLoss: true },
    ];
    const orders = [];
    const users = [];

    class MockOrder {
        constructor(doc) { Object.assign(this, doc, { _id: `o-${orders.length + 1}`, createdAt: new Date() }); }
        async save() { orders.push(this); return this; }
        static find(query) {
            const filtered = orders.filter((o) => !query.userId || o.userId === query.userId);
            return { sort: async () => [...filtered].reverse() };
        }
    }

    class MockHolding {
        constructor(doc) { Object.assign(this, doc, { _id: doc._id || `h-${holdings.length + 1}` }); }
        async save() {
            const idx = holdings.findIndex((h) => h._id === this._id);
            if (idx >= 0) holdings[idx] = this;
            else holdings.push(this);
            return this;
        }
        static async find(query) {
            if (query.userId) return holdings.filter((h) => h.userId === query.userId);
            return holdings.filter((h) => !h.userId);
        }
        static async findOne(query) {
            return holdings.find((h) => h.userId === query.userId && h.name === query.name) || null;
        }
        static async deleteOne(query) {
            const idx = holdings.findIndex((h) => h._id === query._id);
            if (idx >= 0) holdings.splice(idx, 1);
        }
    }

    holdings.push(
        new MockHolding({ _id: "h1", userId: "user-1", name: "INFY", qty: 2, avg: 1500, price: 1550, net: "+3.33%", day: "-0.50%" })
    );

    const MockPosition = {
        async find(query) {
            if (query.userId) return positions.filter((p) => p.userId === query.userId);
            return positions.filter((p) => !p.userId);
        },
    };

    class MockUser {
        constructor(doc) { Object.assign(this, doc, { _id: `user-${users.length + 1}`, createdAt: new Date() }); }
        async save() {
            const salt = await bcrypt.genSalt(4);
            this.password = await bcrypt.hash(this.password, salt);
            users.push(this);
            return this;
        }
        static async findOne(query) {
            return users.find((u) => (query.email ? u.email === query.email : u.username === query.username)) || null;
        }
        static async findById(id) {
            return users.find((u) => u._id === id) || null;
        }
    }

    const mockGetStockData = async (symbol) => ({
        symbol,
        quotes: [{ date: "2026-01-01T00:00:00.000Z", close: 2500 }],
    });

    return {
        HoldingsModel: MockHolding,
        PositionsModel: MockPosition,
        OrdersModel: MockOrder,
        User: MockUser,
        getStockData: mockGetStockData,
    };
}

test("JWT signToken and verifyToken roundtrip, tamper, and expiry checks", () => {
    const token = signToken({ id: "u1", email: "a@b.com" }, 60);
    const decoded = verifyToken(token);
    assert.equal(decoded.id, "u1");
    assert.equal(decoded.email, "a@b.com");

    const parts = token.split(".");
    const tampered = `${parts[0]}.${parts[1]}.invalidSig`;
    assert.equal(verifyToken(tampered), null);

    const expired = signToken({ id: "u1" }, -10);
    assert.equal(verifyToken(expired), null);
});

test("API routes enforce auth, validate input, and update portfolio on orders", async () => {
    const deps = createMockStores();
    const app = createApp(deps);

    const health = await makeRequest(app, "GET", "/");
    assert.equal(health.status, 200);
    assert.equal(health.body, "Backend is running");
    assert.equal(health.headers["x-content-type-options"], "nosniff");
    assert.equal(health.headers["x-frame-options"], "SAMEORIGIN");

    const unauthHoldings = await makeRequest(app, "GET", "/allHoldings");
    assert.equal(unauthHoldings.status, 401);
    const unauthOrder = await makeRequest(app, "POST", "/newOrder", {
        body: { name: "INFY", qty: 1, price: 100, mode: "BUY" },
    });
    assert.equal(unauthOrder.status, 401);

    const badSignup = await makeRequest(app, "POST", "/signup", {
        body: { email: "u@example.com", username: "u1", password: "123", fullName: "Test User" },
    });
    assert.equal(badSignup.status, 400);

    const signupRes = await makeRequest(app, "POST", "/signup", {
        body: { email: "u@example.com", username: "u1", password: "password123", fullName: "Test User" },
    });
    assert.equal(signupRes.status, 201);
    assert.equal(signupRes.body.success, true);

    const loginRes = await makeRequest(app, "POST", "/login", {
        body: { email: "u@example.com", password: "password123" },
    });
    assert.equal(loginRes.status, 200);
    assert.ok(loginRes.body.token);
    assert.equal(loginRes.body.user.password, undefined);

    const authHeaders = { Authorization: `Bearer ${loginRes.body.token}` };

    const meRes = await makeRequest(app, "GET", "/me", { headers: authHeaders });
    assert.equal(meRes.status, 200);
    assert.equal(meRes.body.user.email, "u@example.com");

    const badOrder = await makeRequest(app, "POST", "/newOrder", {
        headers: authHeaders,
        body: { name: "INFY", qty: -2, price: 1500, mode: "BUY" },
    });
    assert.equal(badOrder.status, 400);

    const goodOrder = await makeRequest(app, "POST", "/newOrder", {
        headers: authHeaders,
        body: { name: "INFY", qty: 3, price: 1600, mode: "BUY" },
    });
    assert.equal(goodOrder.status, 201);
    assert.equal(goodOrder.body.order.qty, 3);

    const ordersRes = await makeRequest(app, "GET", "/allOrders", { headers: authHeaders });
    assert.equal(ordersRes.status, 200);
    assert.equal(ordersRes.body.length, 1);

    const holdingsRes = await makeRequest(app, "GET", "/allHoldings", { headers: authHeaders });
    assert.equal(holdingsRes.status, 200);
    assert.equal(holdingsRes.body[0].qty, 5);

    const positionsRes = await makeRequest(app, "GET", "/allPositions", { headers: authHeaders });
    assert.equal(positionsRes.status, 200);
    assert.equal(positionsRes.body.length, 1);

    const badStock = await makeRequest(app, "GET", "/stock/BAD%20SYMBOL!");
    assert.equal(badStock.status, 400);
    const goodStock = await makeRequest(app, "GET", "/stock/RELIANCE.NS");
    assert.equal(goodStock.status, 200);
    assert.equal(goodStock.body.symbol, "RELIANCE.NS");
});
