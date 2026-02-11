"use client";

import {useState, useEffect} from "react";

export default function AdminClient() {

    const [show, setShow] = useState<boolean>(false);

    useEffect(() => {

        fetch("/api/state")
            .then((res : Response) => res.json())
            .then(data => setShow(data.showPart2));

    }, []);

    async function setGlobalState(state: boolean) {

        const res = await fetch("/api/state", {
            method: "POST",
            headers: {"content-type": "application/json"},
            body: JSON.stringify({ value: state })
        });

        if (!res.ok) {
            console.log("an error occured while fetching global state");
        } else {
            setShow(state);
            //console.log(state);
        }
    }


    return (
        <div className="flex min-h-screen items-center justify-center font-sans bg-fuchsia-200">
            <main className="flex flex-col min-h-screen w-full max-w-5/6 items-center justify-center bg-white ">

                {show ?
                    <button
                        onClick = {() => { setGlobalState(false)} }
                        className="bg-fuchsia-700 rounded-full md:w-36 py-3 text-xl"> Part2 On
                    </button>
                    :
                    <button
                        onClick={() => { setGlobalState(true)}}
                        className="bg-fuchsia-200 rounded-full md:w-36 py-3 text-xl"> Part2 Off
                    </button>
                }

            </main>
        </div>
    )

}