import { test, expect } from "@playwright/test";

test("POST /users/login returns an access token", async ({ request }) => {
  const response = await request.post("/users/login", {
    data: {
      email: "customer@practicesoftwaretesting.com",
      password: "welcome01"
    }
  });
  const body = await response.json();
  expect(response.status()).toBe(200);
  expect(body.access_token).toBeTruthy();
});

test("POST /users/login rejects a wrong password", async ({ request }) => {
  const response = await request.post("/users/login", {
    data: {
      email: "customer@practicesoftwaretesting.com",
      password: "wrongpassword123"
    }
  });
  expect(response.status()).toBe(401);
});

test("GET /users/me returns the customer email", async ({ request }) => {
  // First, log in
  const loginResponse = await request.post("/users/login", {
    data: {
      email: "customer@practicesoftwaretesting.com",
      password: "welcome01"
    }
  });

  const loginBody = await loginResponse.json();
  const token = loginBody.access_token;

  // Use the token to get the current user
  const userResponse = await request.get("/users/me", {
    headers: {
      Authorization: "Bearer " + token
    }
  });

  const userBody = await userResponse.json();

  // Check the customer's email
  expect(userResponse.status()).toBe(200);
  expect(userBody.email).toBe("customer@practicesoftwaretesting.com");
});

test("GET /users/me without a token returns 401", async ({ request }) => {
  const response = await request.get("/users/me");
  expect(response.status()).toBe(401);
});
