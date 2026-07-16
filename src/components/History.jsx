import { useState } from "react";

import { predictSpam } from "../api";

import Navbar from "../components/Navbar";
import Dropdown from "../components/Dropdown";

export default function Detector() {

    const [menuOpen, setMenuOpen] = useState(false);

    const [message, setMessage] = useState("");
    const [result, setResult] = useState("");
    const [loading, setLoading] = useState(false);


    const handlePredict = async () => {

        if (!message.trim()) return;

        setLoading(true);

        const response = await predictSpam(message);

        setResult(response.prediction);


        const oldHistory =
            JSON.parse(localStorage.getItem("spamHistory")) || [];


        oldHistory.push({

            message: message,

            result: response.prediction,

            time: new Date().toLocaleString()

        });


        localStorage.setItem(
            "spamHistory",
            JSON.stringify(oldHistory)
        );


        setLoading(false);

    };


    return (

        <div className="min-h-screen bg-[#F8FBFF]">

            <Navbar setMenuOpen={setMenuOpen} />


            <Dropdown
                menuOpen={menuOpen}
                setMenuOpen={setMenuOpen}
            />


            <div className="flex justify-center items-center h-[80vh]">


                <div className="bg-white p-8 rounded-xl shadow-md w-[500px]">


                    <h2 className="text-3xl font-bold text-blue-600 mb-5 text-center">

                        Spam Detector

                    </h2>


                    <textarea

                        className="w-full border border-gray-300 p-3 rounded-lg outline-none"

                        rows="5"

                        placeholder="Enter Bangla or English message..."

                        value={message}

                        onChange={(e) => setMessage(e.target.value)}

                    />


                    <button

                        onClick={handlePredict}

                        className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"

                    >

                        {loading ? "Checking..." : "Detect"}

                    </button>



                    {result && (

                        <div className="mt-5 text-center">


                            <h3 className="text-xl font-bold">

                                Result:

                            </h3>


                            <p

                                className={`text-2xl font-bold ${
                                    result === "SPAM"
                                    ? "text-red-600"
                                    : "text-green-600"
                                }`}

                            >

                                {result}

                            </p>


                        </div>

                    )}


                </div>


            </div>


        </div>

    );

}