import { cookies } from "next/headers";
import { api } from "./api-client";

type GetProfileResponse = {
  user: {
    id: string;
    name: string;
    matricula: string;
    avatar: string;
    role: string;
    equipes: {
      functionsRole: string;
      avaliaçao: number,
      status: string
    }[];
    createdAt: string
  };
};

export async function getProfile() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  return api
    .get("profile", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .json<GetProfileResponse>();
}
