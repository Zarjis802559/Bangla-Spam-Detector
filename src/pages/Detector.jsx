import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiShield,
  FiSend,
  FiAlertTriangle,
  FiCheckCircle
} from "react-icons/fi";

import { predictSpam } from "../api";


export default function Detector() {


  const [message, setMessage] = useState("");
  const [prediction, setPrediction] = useState("");
  const [loading, setLoading] = useState(false);



  const handleDetect = async () => {


    if (!message.trim()) {

      alert("Please enter a message.");
      return;

    }


    setLoading(true);
    setPrediction("");



    try {


      const data = await predictSpam(message);

      setPrediction(data.prediction);


    }

    catch(error) {


      console.error(error);

      setPrediction("Connection Error");


    }

    finally {

      setLoading(false);

    }


  };



  return (


    <div className="
    min-h-screen
    bg-gradient-to-br
    from-slate-950
    via-blue-950
    to-slate-900
    flex
    items-center
    justify-center
    px-6
    ">


      <motion.div

        initial={{opacity:0,y:40}}
        animate={{opacity:1,y:0}}

        className="
        max-w-3xl
        w-full
        bg-white/10
        backdrop-blur-xl
        border
        border-white/20
        rounded-3xl
        p-8
        shadow-2xl
        "

      >



        <div className="text-center">


          <div className="
          inline-flex
          items-center
          gap-2
          bg-blue-500/20
          text-blue-300
          px-4
          py-2
          rounded-full
          ">

            <FiShield />

            AI Message Scanner

          </div>



          <h1 className="
          mt-5
          text-4xl
          font-bold
          text-white
          ">

            Bangla Spam Detector

          </h1>



          <p className="mt-3 text-gray-300">

            Enter your message and let AI analyze it.

          </p>


        </div>




        <textarea

          rows="7"

          value={message}

          onChange={(e)=>setMessage(e.target.value)}

          placeholder="Write your Bangla message here..."

          className="
          mt-8
          w-full
          rounded-2xl
          bg-black/20
          border
          border-white/20
          p-5
          text-white
          placeholder-gray-400
          resize-none
          focus:outline-none
          focus:ring-2
          focus:ring-blue-400
          "

        />




        <button

          onClick={handleDetect}

          disabled={loading}

          className="
          mt-6
          w-full
          flex
          items-center
          justify-center
          gap-3
          bg-blue-500
          hover:bg-blue-600
          text-white
          py-4
          rounded-xl
          font-semibold
          text-lg
          transition
          "

        >

          <FiSend />

          {loading ? "Analyzing..." : "Detect Spam"}

        </button>





        {
          prediction && (

            <motion.div

              initial={{opacity:0,scale:0.8}}

              animate={{opacity:1,scale:1}}

              className="
              mt-8
              bg-white/10
              rounded-2xl
              p-6
              text-center
              "

            >


              {
                prediction === "Spam"

                ?

                <FiAlertTriangle
                  size={45}
                  className="mx-auto text-red-400"
                />

                :

                <FiCheckCircle
                  size={45}
                  className="mx-auto text-green-400"
                />

              }



              <h2 className="mt-4 text-gray-300">

                Prediction Result

              </h2>



              <p
                className={`
                mt-2
                text-3xl
                font-bold

                ${
                  prediction === "Spam"
                  ?
                  "text-red-400"
                  :
                  "text-green-400"
                }
                `}
              >

                {prediction}

              </p>



            </motion.div>

          )
        }



      </motion.div>


    </div>


  );
}