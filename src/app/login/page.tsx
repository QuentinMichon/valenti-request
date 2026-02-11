"use client";

import {useState} from "react";
import {redirect} from "next/navigation";

export default function Login() {

    const [code, setCode] = useState<string>("");
    const [error, setError] = useState<boolean>(false);

    async function login() {
        const response = await fetch("api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ password: code })
        })

        const body = await response.json();    // ce serait bien de faire un type spécifique

        if (!response.ok) {
            setError(true);
        } else if(body.type == "user") {
            window.location.href = "/";
        } else if(body.type == "admin") {
            window.location.href = "/admin";
        }

    }

    return (
        <div className="flex min-h-screen items-center justify-center font-sans bg-fuchsia-200">
            <main className="flex flex-col min-h-screen w-full max-w-5/6 items-center justify-center bg-white ">
                <h1 className="font-semibold text-fuchsia-700 text-2xl md:text-5xl "> LOGIN </h1>

                <div className="mt-12 mb-4 ">
                    <input
                        type="password"
                        value={code}
                        className="border-3 p-3 text-fuchsia-700 accent-white"
                        onChange={(e) => setCode(e.target.value)}
                        placeholder="Mot de passe"
                    />
                    <button
                        className="w-5/6 md:w-36 m-2 py-3 rounded-full bg-fuchsia-700 text-md font-semibold text-md md:text-xl"
                        onClick={() => login()}
                    > connexion </button>
                </div>

                {error && ( <p className="text-xl text-red-500"> mot de passe incorrect </p> )}


            </main>
        </div>
    );
}
