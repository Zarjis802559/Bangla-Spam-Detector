import { motion, AnimatePresence } from "framer-motion";
import { FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";

export default function ResultCard({ result }) {
  if (!result) return null;

  const isSpam = result === "SPAM";

  return (
    <AnimatePresence>
      <motion.div
        key={result}
        initial={{ opacity: 0, y: -40, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className={`relative overflow-hidden rounded-3xl shadow-xl p-8 mb-8
        ${
          isSpam
            ? "bg-red-50 border-2 border-red-400"
            : "bg-green-50 border-2 border-green-400"
        }`}
      >
        {/* Background Animation */}

        {isSpam ? (
          <motion.div
            animate={{
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              repeat: Infinity,
              duration: 1,
            }}
            className="absolute inset-0 bg-red-200"
          />
        ) : (
          <>
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-2xl"
                style={{
                  left: `${Math.random() * 90}%`,
                  top: `${Math.random() * 30 + 40}%`,
                }}
                animate={{
                  y: [-10, -120],
                  opacity: [1, 0],
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: i * 0.3,
                }}
              >
                🌸
              </motion.div>
            ))}
          </>
        )}

        <div className="relative flex flex-col items-center">

          {isSpam ? (
            <motion.div
              animate={{
                rotate: [-8, 8, -8],
              }}
              transition={{
                repeat: Infinity,
                duration: 0.4,
              }}
            >
              <FaExclamationTriangle
                size={70}
                className="text-red-600"
              />
            </motion.div>
          ) : (
            <motion.div
              animate={{
                scale: [1, 1.15, 1],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
              }}
            >
              <FaCheckCircle
                size={70}
                className="text-green-600"
              />
            </motion.div>
          )}

          <h2
            className={`mt-5 text-3xl md:text-4xl font-bold ${
              isSpam ? "text-red-700" : "text-green-700"
            }`}
          >
            {isSpam ? "SPAM DETECTED" : "SAFE MESSAGE"}
          </h2>

          <p className="mt-4 text-center text-lg text-gray-700 max-w-2xl">

            {isSpam
              ? "⚠️ এই মেসেজটি SPAM হিসেবে শনাক্ত হয়েছে।"
              : "🌸 এই মেসেজটি নিরাপদ (HAM)।"}

          </p>

        </div>

      </motion.div>
    </AnimatePresence>
  );
}