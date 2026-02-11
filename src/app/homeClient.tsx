"use client";

import confetti from "canvas-confetti";
import {useEffect, useState} from "react";

export default function HomeClient() {

    const [accepted, setAccepted] = useState<boolean>(false);
    const [show, setShow] = useState<boolean>(false);

    useEffect(() => {

        fetch("/api/state")
            .then((res : Response) => res.json())
            .then(data => setShow(data.showPart2));

    }, []);

    // envoie email
    async function sendMail() {
        try {
            const res = await fetch("/api/email", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    message: "Vous avez accepté de passer votre soirée de St-Valentin avec vôtre Quentinouille préféré.\n\n" +
                        "Rendez-vous à 19h00 au flon. Venez avec vôtre plus belle robe <3",
                }),
            });

            if (res.status === 200) {
                console.log("Email sent wth success!");
            }

            const data = await res.json();

            if (!res.ok || !data.success) {
                throw new Error(data.error ?? "Erreur inconnue");
            }
        } catch (error) {
            console.log(error);
        }
    }

    // animation confetti
    const shootHearts = () => {
        confetti({
            particleCount: 400,
            spread: 90,
            angle: 45,
            ticks: 400,
            origin: { x : 0, y: 1 }, // depuis le haut
            shapes: ["circle"],
            colors: ["#ff0f3b", "#ff758f", "#ff8fa3"],
            scalar: 1.2,
            startVelocity: 80
        });

        confetti({
            particleCount: 200,
            spread: 90,
            angle: 135,
            ticks: 400,
            origin: { x : 1, y: 1 }, // depuis le haut
            shapes: ["circle"],
            colors: ["#ff4d6d", "#ff758f", "#ff8fa3"],
            scalar: 1.2,
            startVelocity: 80
        });

        if(!accepted) {
            setAccepted(true);
            sendMail();
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center font-sans bg-fuchsia-200">
            <main className="flex flex-col min-h-screen w-full max-w-5/6 items-center justify-center bg-white ">
                <h1 className="font-semibold text-fuchsia-700 text-2xl md:text-5xl "> Invitation St-Valentin </h1>

                <div className="m-12">
                    <div className="flex justify-center mb-3">
                        <h2 className="text-fuchsia-700">1er Partie</h2>
                    </div>
                    <p className="font-light text-gray-400 text-md md:text-2xl">
                        Lieu : NEKO SUSHI <br/>
                        Date : 14 Février 2026 <br/>
                        Heure : 18h45
                    </p>
                </div>

                { show ?
                    <div className="mb-14">
                        <div className="flex justify-center mb-3">
                            <h2 className="text-fuchsia-700">2e Partie</h2>
                        </div>
                        <p className="font-light text-gray-400 text-md md:text-2xl">
                            Activité : Cinéma <br/>
                            Film : Notting Hill
                        </p>
                    </div>
                    :
                    <div className="mb-14">
                        <div className="flex justify-center mb-3">
                            <h2 className="text-fuchsia-700">2e Partie</h2>
                        </div>
                        <p className="font-light text-gray-400 text-md md:text-2xl">
                            Info : pas encore disponible...
                        </p>
                    </div>
                }

                <div className="flex flex-col md:flex-row m-5 space-x-16 items-center justify-center w-full">
                    <button
                        className="w-5/6 md:w-36 m-2 py-3 rounded-full bg-fuchsia-700 text-md font-semibold text-md md:text-xl"
                        onClick={shootHearts}> Accept
                    </button>
                    <button
                        className="w-5/6 md:w-36 py-3 rounded-full border-2 md:border-3 border-fuchsia-700 text-fuchsia-700 font-semibold text-md md:text-xl"> Decline
                    </button>
                </div>

                {
                    accepted && (<img className="w-82" src="/tenor.gif" alt="GIF" />)
                }

            </main>
        </div>
    );
}
