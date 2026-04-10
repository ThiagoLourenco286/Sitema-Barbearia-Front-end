import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getProfile } from "@/http/get-profile";

export async function isAuthenticated() {
  const token = (await cookies()).get("token")?.value;

  return token;
}

export async function auth() {
  const cookiesStore = cookies();
  const token = (await cookiesStore).get("token")?.value;

  if (!token) {
    redirect("/auth/sign-in");
  }

  try {
    const { user } = await getProfile();

    return user;
  } catch(error)  {
    console.log(error)
    redirect('/auth/sign-out')
  }
}
