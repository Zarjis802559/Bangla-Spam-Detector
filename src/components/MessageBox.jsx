import { useEffect, useRef } from "react";
import { FaArrowUp } from "react-icons/fa";

export default function MessageBox({
  message,
  setMessage,
  onSend,
  loading,
}) {
  const textareaRef = useRef(null);

  // Auto resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;

    if (!textarea) return;

    textarea.style.height = "auto";

    textarea.style.height =
      Math.min(textarea.scrollHeight, 260) + "px";
  }, [message]);

  const handleKeyDown = (e) => {
    // Enter = Send
    // Shift + Enter = New Line
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();

      if (message.trim() !== "") {
        onSend();
      }
    }
  };

  const wordCount =
    message
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;

  return (
    <div className="w-full max-w-4xl mx-auto">

      <div className="relative bg-white rounded-3xl shadow-xl border border-blue-200 p-5">

        <textarea
          ref={textareaRef}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="আপনার মেসেজ এখানে লিখুন..."
          className="
          w-full
          min-h-[120px]
          max-h-[260px]
          overflow-y-auto
          resize-none
          bg-transparent
          text-gray-800
          text-lg
          outline-none
          pr-16
          placeholder:text-gray-400
          "
        />

        <div className="flex justify-between items-center mt-4">

          <span className="text-sm text-gray-500">

            Words : {wordCount}

          </span>

          <button
            onClick={onSend}
            disabled={loading || message.trim() === ""}
            className="
            w-14
            h-14
            rounded-full
            bg-blue-500
            hover:bg-blue-600
            disabled:bg-gray-300
            disabled:cursor-not-allowed
            flex
            items-center
            justify-center
            text-white
            shadow-lg
            transition-all
            duration-300
            hover:scale-105
            "
          >
            {loading ? (

              <div
                className="
                w-6
                h-6
                border-2
                border-white
                border-t-transparent
                rounded-full
                animate-spin
                "
              />

            ) : (

              <FaArrowUp size={18} />

            )}
          </button>

        </div>

      </div>

    </div>
  );
}