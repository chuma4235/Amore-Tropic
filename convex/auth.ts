import Google from "@convex-dev/auth/providers/Google";
import { Password } from "@convex-dev/auth/providers/Password";
import { convexAuth } from "@convex-dev/auth/server";

export default convexAuth({
  providers: [Google, Password],
});
