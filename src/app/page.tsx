import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import HomeClient from "@/app/homeClient";

export default async function Home() {

    const cookie = await cookies();
    const logged = cookie.get("userLogged");

    if (!logged) {
        redirect("/login");
    }

    return <HomeClient/>;
}
