import "dotenv/config";
import expressOpenIdConnect from "express-openid-connect";

const { auth } = expressOpenIdConnect;

console.log("AUTH0 MIDDLEWARE FILE LOADED");
const auth0Config = auth({
  authRequired: false,
  auth0Logout: true,
  secret: process.env.SECRET!,
  baseURL: process.env.BASE_URL!,
  clientID: process.env.CLIENT_ID!,
  clientSecret: process.env.CLIENT_SECRET!,
  issuerBaseURL: process.env.ISSUER_BASE_URL!,

  authorizationParams: {
    response_type: "code",
    scope: "openid profile email",
    prompt: "login"
  },

  afterCallback: (_req, _res, session) => {
    console.log("\n========== LOGIN SUCCESS ==========");
    console.log("COPY THIS TOKEN INTO POSTMAN:");
    console.log(session.access_token);
    console.log("===================================\n");

    return session;
  }
});

export default auth0Config;
