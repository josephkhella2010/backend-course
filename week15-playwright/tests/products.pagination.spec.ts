import { test, expect } from "@playwright/test";

test("GET /products?page=2 returns page 2", async ({ request }) => {
  const response = await request.get("/products", {
    params: { page: 2 }
  });

  const body = await response.json();

  expect(response.status()).toBe(200);
  expect(body.current_page).toBe(2);
});



test("Page 1 and page 2 return different products", async ({ request }) => {
  const page1Response = await request.get("/products", {
    params: { page: 1 }
  });

  const page2Response = await request.get("/products", {
    params: { page: 2 }
  });

  const page1Body = await page1Response.json();
  const page2Body = await page2Response.json();

  const page1Ids = page1Body.data.map((product: { id: string }) => product.id);
  const page2Ids = page2Body.data.map((product: { id: string }) => product.id);

  expect(page1Ids).not.toEqual(page2Ids);
});