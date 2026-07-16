import { motion } from "framer-motion";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-100 py-12 px-6">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-2"
      >

        {/* Left Side */}
        <div className="bg-blue-600 text-white p-10">

          <h1 className="text-4xl font-bold mb-6">
            Contact Us
          </h1>

          <p className="text-blue-100 leading-7">
            Have questions about the Bangla Spam Detector?
            We'd love to hear from you. Send us a message
            and we'll respond as soon as possible.
          </p>

          <div className="mt-10 space-y-6">

            <div className="flex items-center gap-4">
              <FaEnvelope size={22} />
              <span>support@spamdetector.com</span>
            </div>

            <div className="flex items-center gap-4">
              <FaPhoneAlt size={22} />
              <span>+880 1XXXXXXXXX</span>
            </div>

            <div className="flex items-center gap-4">
              <FaMapMarkerAlt size={22} />
              <span>RUET, Rajshahi, Bangladesh</span>
            </div>

          </div>

          <div className="flex gap-5 mt-10">

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-gray-300 transition"
            >
              <FaFacebook size={28} />
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-gray-300 transition"
            >
              <FaGithub size={28} />
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-gray-300 transition"
            >
              <FaLinkedin size={28} />
            </a>

          </div>

        </div>

        {/* Right Side */}
        <div className="p-10">

          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Send Message
          </h2>

          <form className="space-y-5">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full border rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full border rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <textarea
              rows="6"
              placeholder="Write your message..."
              className="w-full border rounded-xl p-4 resize-none outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold transition"
            >
              Send Message
            </button>

          </form>

        </div>

      </motion.div>

    </div>
  );
}