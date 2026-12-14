import { defineApp } from "convex/server";
import { v } from "convex/values";
import auth from "@convex-dev/auth/convex.config.js";
import email from "@convex-dev/auth/components/email/convex.config.js";
import password from "@convex-dev/auth/components/password/convex.config.js";
import resend from "@convex-dev/resend/convex.config.js";

const app = defineApp({
  env: {
    RESEND_API_KEY: v.string(),
    AUTH_EMAIL_FROM: v.string(),
  },
});

app.use(auth);
app.use(email);
app.use(password);
app.use(resend);

export default app;
