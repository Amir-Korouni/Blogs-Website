import { redirect } from "next/navigation";
import { auth } from "./auth";

/**
 * @description Now we want to initiate protected route.
 * @description check all session's are set or not.
 */
const AuthProtected = async () => {
  const session = await auth();

  if (!session?.user.name) {
    redirect("/signin");
  }

  if (!session.user.accessToken || session.error) {
    redirect("/signin");
  }
};

export default AuthProtected;
