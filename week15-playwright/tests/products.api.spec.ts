import { test, expect } from "@playwright/test";

test("GET/ products return status 200", async ({ request }) => {
  const result = await request.get("/products");
  expect(result.status()).toBe(200);
});

test("GET /products returns JSON", async ({ request }) => {
  const result = await request.get("/products");

  expect(result.headers()["content-type"]).toContain("application/json");
});

test("First product has a name and a price", async ({ request }) => {
  const result = await request.get("/products");
  const body = await result.json();

  expect(body.data[0].name).toBeTruthy();
  expect(body.data[0].price).toBeDefined();
});

test("GET/products returns at least 3 products", async ({ request }) => {
  const result = await request.get("/products");
  const body = await result.json();
  //console.log(body.data[0]);
  expect(body.data.length).toBeGreaterThanOrEqual(3);
});

test("GET /products/{id} returns the correct product", async ({ request }) => {
  const response = await request.get("/products");
  const body = await response.json();

  const firstProduct = body.data[0];
  const product = await request.get(`/products/${firstProduct.id}`);
  const productBody = await product.json();
  expect(productBody.name).toBe(firstProduct.name);
});

test("GET /products/does-not-exist returns an error", async ({ request }) => {
  const response = await request.get("/products/does-not-exist");

  console.log("Status code:", response.status());
});

test("GET /products/does-not-exist returns 404", async ({ request }) => {
  const response = await request.get("/products/does-not-exist");

  expect(response.status()).toBe(404);
});
