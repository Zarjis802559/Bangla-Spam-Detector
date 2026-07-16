import { useState } from "react";
import { motion } from "framer-motion";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

export default function FAQ() {
  const faqs = [
    {
      question: "What is the Bangla Spam Detector?",
      answer:
        "The Bangla Spam Detector is an AI-powered web application that analyzes Bangla messages and predicts whether they are Spam or Not Spam.",
    },
    {
      question: "How does it work?",
      answer:
        "The application sends the entered message to a trained Machine Learning model through a Flask backend, which returns the prediction.",
    },
    {
      question: "Can I detect English messages?",
      answer:
        "This version is mainly trained for Bangla messages. English detection may not provide accurate results.",
    },
    {
      question: "Is my message stored?",
      answer:
        "No. Your message is only used for prediction unless you explicitly enable history or database storage.",
    },
    {
      question: "How accurate is the prediction?",
      answer:
        "The prediction accuracy depends on the quality of the trained machine learning model and dataset. In most cases, it provides reliable results.",
    },
    {
      question: "Who developed this project?",
      answer:
        "This project was developed as a Machine Learning and Web Development project using React, Tailwind CSS, Flask, and Python.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="text-4xl font-bold text-center text-blue-600">
          Frequently Asked Questions
        </h1>

        <p className="text-center text-gray-600 mt-4 mb-10">
          Find answers to the most commonly asked questions about the Bangla
          Spam Detector.
        </p>

        <div className="space-y-5">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              layout
              className="bg-white rounded-2xl shadow-md overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center px-6 py-5 text-left"
              >
                <span className="font-semibold text-lg text-gray-800">
                  {faq.question}
                </span>

                {openIndex === index ? (
                  <FaChevronUp className="text-blue-600" />
                ) : (
                  <FaChevronDown className="text-blue-600" />
                )}
              </button>

              {openIndex === index && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="px-6 pb-6 text-gray-600 leading-7"
                >
                  {faq.answer}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}