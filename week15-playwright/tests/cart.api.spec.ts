import { test, expect } from "@playwright/test";

test("Create a cart, add a product and verify the cart", async ({
  request
}) => {
  // 1. Create a new cart
  const cartResponse = await request.post("/carts");
  //console.log("Create cart status:", cartResponse.status());

  expect(cartResponse.ok()).toBeTruthy();

  const cartBody = await cartResponse.json();
  const cartId = cartBody.id;

  // console.log("Cart ID:", cartId);

  // 2. Get the products and select the first one
  const productsResponse = await request.get("/products");
  const productsBody = await productsResponse.json();

  const firstProduct = productsBody.data[0];
  const productId = firstProduct.id;

  console.log("Product ID:", productId);

  // 3. Add the product to the cart with quantity 2
  const addResponse = await request.post(`/carts/${cartId}`, {
    data: {
      product_id: productId,
      quantity: 2
    }
  });

  //console.log("Add product status:", addResponse.status());
  expect(addResponse.ok()).toBeTruthy();

  // 4. Get the cart
  const getCartResponse = await request.get(`/carts/${cartId}`);
  expect(getCartResponse.ok()).toBeTruthy();

  const cart = await getCartResponse.json();

  // 5. Verify the cart contents
  expect(cart.cart_items).toHaveLength(1);
  expect(cart.cart_items[0].product_id).toBe(productId);
  expect(cart.cart_items[0].quantity).toBe(2);

  // 6. Extra check: product name matches the product list
  expect(cart.cart_items[0].product.name).toBe(firstProduct.name);
});
