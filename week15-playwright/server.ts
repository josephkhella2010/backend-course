import "dotenv/config";
import express from "express";
import expressOpenIdConnect from "express-openid-connect";
import auth0Config from "./middleware/auth0.js";
import productsRoute from "./src/product.js";

const { requiresAuth } = expressOpenIdConnect;

const app = express();
const PORT = process.env.PORT || 3300;

app.use(express.json());
app.use(auth0Config);

// TEMPORARY: print the session cookie
app.use((req, _res, next) => {
  if (req.path === "/") {
    console.log("SESSION COOKIE:");
    console.log(req.headers.cookie);
  }

  next();
});

app.get("/", (_req, res) => {
  res.send("Welcome to my Auth0 Backend!");
});

app.get("/profile", requiresAuth(), (req, res) => {
  res.json({
    message: "You are authenticated!",
    user: req.oidc.user
  });
});

app.use("/api", productsRoute);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
