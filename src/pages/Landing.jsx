import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiShield, FiZap, FiCpu } from "react-icons/fi";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">

      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">

        {/* Left Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full">
            <FiShield size={20} />
            AI Powered Security
          </div>


          <h1 className="mt-6 text-5xl md:text-7xl font-bold leading-tight">

            Bangla
            <br />

            <span className="text-blue-400">
              Spam Detector
            </span>

          </h1>


          <p className="mt-6 text-lg text-gray-300 leading-8">

            Detect unwanted Bangla SMS and messages instantly.
            Our machine learning model analyzes text patterns
            and predicts whether a message is
            <strong> Spam </strong>
            or
            <strong> Not Spam</strong>.

          </p>



          <div className="flex flex-wrap gap-5 mt-10">


            <button
              onClick={() => navigate("/detect")}
              className="
              bg-blue-500
              hover:bg-blue-600
              px-8
              py-4
              rounded-xl
              text-lg
              font-semibold
              shadow-xl
              transition
              "
            >

              Start Detection

            </button>



            <button
              onClick={() => navigate("/about")}
              className="
              border
              border-blue-400
              text-blue-300
              hover:bg-blue-400
              hover:text-black
              px-8
              py-4
              rounded-xl
              text-lg
              font-semibold
              transition
              "
            >

              Learn More

            </button>


          </div>



          {/* Feature Cards */}

          <div className="grid grid-cols-3 gap-4 mt-12">


            <div className="bg-white/10 backdrop-blur p-4 rounded-xl">

              <FiCpu className="text-blue-400 text-2xl"/>

              <p className="mt-3 text-sm">
                ML Based
              </p>

            </div>



            <div className="bg-white/10 backdrop-blur p-4 rounded-xl">

              <FiZap className="text-yellow-400 text-2xl"/>

              <p className="mt-3 text-sm">
                Fast
              </p>

            </div>



            <div className="bg-white/10 backdrop-blur p-4 rounded-xl">

              <FiShield className="text-green-400 text-2xl"/>

              <p className="mt-3 text-sm">
                Secure
              </p>

            </div>


          </div>


        </motion.div>




        {/* Right Section */}

        <motion.div

          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}

          className="flex justify-center"

        >

          <div className="
          w-80
          h-80
          rounded-full
          bg-blue-500/20
          flex
          items-center
          justify-center
          shadow-2xl
          ">


            <div className="
            w-56
            h-56
            rounded-3xl
            bg-white/10
            backdrop-blur-xl
            flex
            items-center
            justify-center
            text-8xl
            ">

              🛡️

            </div>


          </div>


        </motion.div>


      </div>


    </div>
  );
}