import { cookies } from "next/headers";

export async function POST(req: Request) {
    const { password } = await req.json();

    if (password == "1234") {
        // Création de la session avec le cookie
        (await cookies()).set("userLogged", "true", {
            httpOnly: true,
            path: "/",
        });

        return Response.json({
            success: true,
            type: "user",
        },{
            status: 200
        });
    }

    if (password == "admin") {
        // Création de la session admin
        (await cookies()).set("adminLogged", "true", {
            httpOnly: true,
            path: "/",
        })

        return Response.json({
            success: true,
            type: "admin",
        },{
            status : 200
        });
    }

    return Response.json(
        { success: false },
        { status: 401 }
    );
}
