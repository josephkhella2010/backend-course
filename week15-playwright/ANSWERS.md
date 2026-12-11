# Exercise 1: Explore the API

**Question 1: Write down the URL of the products endpoint and three fields that every product has.**

URL: `https://api.practicesoftwaretesting.com/products`

Three product fields:

- `id`
- `name`
- `price`

**Question 2: The website and the API show the same products. Why?**

The website gets product information from the API using a GET request to the `/products` endpoint. The API returns the products as JSON, and the frontend displays that data on the website.

# Exercise 2: Your first API tests

**Question: Run `npx playwright show-report`. What do you see? How can this report help you when a test fails?**

- Answer:The HTML report shows the results of my tests. It tells me which tests passed or failed, which browser was used, and how long each test took.

If a test fails, the report helps me find the problem by showing the error message, the expected and actual results, and where the failure happened in the test.

# Exercise 3: One product

### Question: Which status code did you get for the product that does not exist? Is this the code you expected? Why?

- Answer: I got status code 404 (Not Found) for the product that does not exist.

Yes, this is the code I expected because the product ID does not exist in the API. The server cannot find a product with that ID, so it returns a 404 status code.

# Exercise 4: Logging in

### Question: Why is it important to test the wrong password and the missing token too, not only the happy path?

- Answer: It is important because we need to make sure the API is secure and handles errors correctly. Testing a wrong password checks that users cannot log in with incorrect credentials. Testing a missing token checks that unauthorized users cannot access protected information. These tests help prevent unauthorized access and protect customer data.

# Exercise 5: Pages of products

### Question: Why does an API split a long list into pages?

- Answer: An API splits a long list into pages to improve performance and reduce the amount of data sent at once. This makes responses faster, uses less bandwidth, and makes it easier for applications to display and manage large amounts of data.

# Exercise 6: Fill a shopping cart

### Question 1: Why do you get the product ID from the API first, instead of writing the ID directly in your test?

- Answer: I get the product ID from the API because product IDs can change. Getting the ID dynamically makes the test more reliable and reusable. It also makes sure that the product actually exists.

### Question 2: What did your own check show? Did the API behave as you expected?

- Answer: My extra check verified that the product name in the cart matches the product name returned by the products endpoint. The API behaved as expected because the correct product was added to the cart with a quantity of 2.
