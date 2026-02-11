import AdminClient from "@/app/admin/adminClient";
import {cookies} from "next/headers";
import {redirect} from "next/navigation";

export default async function AdminPage() {

    const cookie = await cookies();
    const logged = cookie.get("adminLogged");

    if (!logged) {
        redirect("/login");
    }

    return (<AdminClient/>);
}