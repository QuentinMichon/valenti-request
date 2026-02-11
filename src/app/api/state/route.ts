import { globalState } from "@/lib/globalState";
import { cookies } from "next/headers";


export async function GET() {
    return Response.json({ showPart2: globalState.showPart2 });
}


export async function POST(req: Request) {
    const cookieStore = await cookies();        // cookie de l'utilisateur
    const adminLogged = cookieStore.get("adminLogged");

    if(!adminLogged) {
        return Response.json(
            {error: "Access denied"},
            {status: 401}
        );
    }

    const { value } = await req.json();
    globalState.showPart2 = value;

    return Response.json({ success: true});
}