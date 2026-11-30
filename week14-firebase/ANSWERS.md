# EXERCISE 1: Add a "Login with GitHub" button

## Question: Why does Fetch Secure Data still work even though the backend code was not changed?

- Answer: The backend does not need to change because Firebase Authentication creates a Firebase ID token for users regardless of which provider they use. When a user signs in with GitHub, Firebase creates an ID token. The frontend sends this token to the backend, and Firebase Admin verifies it. Therefore, the backend can authenticate users from different providers using the same verification process.

# EXERCISE 2: Add a register and login form

### Question: Why does Firebase give the same error for "wrong password" and "this email doesn't exist"? How does that protect your users?

- Answer: Firebase gives the same error for a wrong password and an email that doesn't exist to protect users' privacy. This is called email enumeration protection.

If Firebase gave different errors, attackers could enter random email addresses and discover which ones have registered accounts.

By returning the same error, Firebase makes it harder for attackers to identify valid accounts. This helps protect users from targeted attacks, spam, and privacy violations.

# EXERCISE 3: Unit tests for the login UI

### Question: Test 2 uses queryByText , but the other tests use getByText . What is the difference, and why does Test 2 need queryByText ?

- Answer: getByText() throws an error if the element cannot be found, while queryByText() returns null when the element is not found.

Test 2 uses queryByText() because it checks that the Google and GitHub login buttons are not displayed after a user logs in. Using queryByText() allows us to check that these buttons are absent without causing an error.

# Exercise 4: Integration test for the secure API

### Question: Test 2 and Test 3 send the same request, but with a different token. Why do we need both tests? What bug could slip through if we only had Test 3?

- Answer: We need both tests to make sure the authentication middleware handles both valid and invalid tokens correctly. Test 2 checks that an incorrect token is rejected with a 401 Unauthorized response, while Test 3 checks that a correct token is accepted with a 200 response.

If we only had Test 3, a bug that allows any token to access the protected API could go unnoticed. Test 2 ensures that unauthorized users cannot access protected data.

# Exercise 5:

### Question: Why does this matter in a real app? Which problem does it solve for the user? Answer in 2–3 sentences.

- Answer: This matters because users expect to stay logged in when they refresh or reopen an application. Using onAuthStateChanged restores the user's authentication state automatically, so they don't have to log in again every time they refresh the page. This creates a smoother and more convenient user experience.