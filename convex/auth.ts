import { setupEmailPassword } from "@convex-dev/auth/methods/email-password/server";
import { setupConvexAuth } from "@convex-dev/auth/server";
import { components, internal } from "./_generated/api";
import { env } from "./_generated/server";

const auth = setupConvexAuth({ component: components.auth });

export const { signOut, refreshSession, isAuthenticated } = auth;

export const {
  signUpWithEmailPassword,
  completeSignUpWithEmailPassword,
  signInWithEmailPassword,
  changePassword,
  startPasswordRecovery,
  checkPasswordRecovery,
  completePasswordRecovery,
  startChangeEmail,
  completeChangeEmail,
} = setupEmailPassword(auth, {
  component: components.authEmail,
  passwordComponent: components.authPassword,
  emailSender: {
    kind: "resend",
    sendEmail: components.resend.lib.sendEmail,
    apiKey: env.RESEND_API_KEY!,
    from: env.AUTH_EMAIL_FROM!,
  },
  urls: {
    signUp: "https://chuma4235.github.io/Amore-Tropic/verify-email",
    changeEmail: "https://chuma4235.github.io/Amore-Tropic/change-email",
    recovery: "https://chuma4235.github.io/Amore-Tropic/reset-password",
  },
}).attachUserCallbacks({
  createUser: internal.users.createEmailPasswordUser,
});
