import { Link } from "react-router-dom";
import { FaArrowLeft, FaShieldAlt } from "react-icons/fa";

export default function About() {
  return (
    <div className="min-h-screen bg-[#F8FBFF] flex justify-center items-center px-5">

      <div className="bg-white shadow-xl rounded-3xl p-8 md:p-12 w-full max-w-3xl">

        <Link
          to="/detect"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-8"
        >
          <FaArrowLeft />
          Back
        </Link>

        <div className="flex justify-center mb-6">
          <FaShieldAlt className="text-6xl text-blue-600" />
        </div>

        <h1 className="text-4xl font-bold text-center text-blue-600 mb-8">
          About
        </h1>

        <p className="text-gray-700 leading-8 text-justify">

          Spam Detector is an AI-powered Bangla SMS Spam Detection System.
          It uses Machine Learning and Natural Language Processing (NLP)
          techniques to classify Bangla messages as Spam or Ham.

        </p>

        <p className="text-gray-700 leading-8 mt-6 text-justify">

          The application is designed with a modern responsive interface
          that works seamlessly on desktop, tablet and mobile devices.

        </p>

        <div className="mt-10 bg-blue-50 rounded-2xl p-5">

          <h2 className="text-xl font-semibold text-blue-600 mb-3">
            Technology Used
          </h2>

          <ul className="list-disc ml-6 text-gray-700 space-y-2">

            <li>Python</li>
            <li>Scikit-learn</li>
            <li>TF-IDF Vectorizer</li>
            <li>Flask API</li>
            <li>React</li>
            <li>Tailwind CSS</li>

          </ul>

        </div>

      </div>

    </div>
  );
}