import { describe, it, expect, beforeAll, afterAll } from "vitest";
import express from "express";
import { createServer } from "node:http";

// Test middleware: accepts only the fixed test-token.
const verifyToken = async (req, res, next) => {
  const authHeader = req.headers["authorization"] || "";
  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "No token provided" });
  }

  try {
    // Accept only our fixed test token.
    if (token !== "test-token") throw new Error("bad token");

    req.user = {
      uid: "user-123",
      email: "test@test.com"
    };

    next();
  } catch {
    res.status(401).json({ error: "Unauthorized" });
  }
};

// Create a small Express app for testing.
const app = express();
app.use(express.json());

app.get("/api/secure-data", verifyToken, (req, res) => {
  res.json({ message: "This is protected data." });
});

let server;
let baseUrl;

// Start the server before the tests.
beforeAll(async () => {
  server = createServer(app);

  await new Promise((resolve) => server.listen(0, resolve));

  const { port } = server.address();
  baseUrl = `http://localhost:${port}`;
});

// Stop the server after the tests.
afterAll(() => server.close());

describe("GET /api/secure-data", () => {
  // Test 1: Requests without a token should be blocked.
  it("returns 401 when there is no token", async () => {
    const res = await fetch(`${baseUrl}/api/secure-data`);

    expect(res.status).toBe(401);
  });

  // Test 2: Requests with an incorrect token should be blocked.
  it("returns 401 when the token is wrong", async () => {
    const res = await fetch(`${baseUrl}/api/secure-data`, {
      headers: { Authorization: "Bearer wrong-token" }
    });

    expect(res.status).toBe(401);
  });

  // Test 3: Requests with the correct token should be accepted.
  it("returns 200 and data when the token is correct", async () => {
    const res = await fetch(`${baseUrl}/api/secure-data`, {
      headers: { Authorization: "Bearer test-token" }
    });

    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.message).toMatch(/protected data/i);
  });

  // Test 4: Requests without the Bearer prefix should be blocked.
  it("returns 401 when the token has no Bearer prefix", async () => {
    const res = await fetch(`${baseUrl}/api/secure-data`, {
      headers: { Authorization: "test-token" }
    });

    expect(res.status).toBe(401);
  });
});
