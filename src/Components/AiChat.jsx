
import React, { useState } from "react";
import axios from "axios";
import Loading from "./Loading";

const AiChat = () => {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [reply, setReply] = useState("");

  const sendMessage = async (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    try {
      setLoading(true);
      setReply("");

      const { data } = await axios.post(
        "http://localhost:5000/api/chat",
        { message }
      );

  const cleanReply = String(data.reply || "")
  .replace(/^#{1,6}\s*/gm, "")
  .replace(/\*\*(.*?)\*\*/g, "$1")
  .replace(/\*(.*?)\*/g, "$1")
  .replace(/__(.*?)__/g, "$1")
  .replace(/_(.*?)_/g, "$1")
  .replace(/```[\w]*\n?/g, "")
  .replace(/`([^`]+)`/g, "$1")
  .replace(/^---+$/gm, "");

setReply(cleanReply);
      setMessage("");
    } catch (error) {
      setReply("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen bg-base-200 p-4">
      <div className="flex h-full max-w-7xl mx-auto bg-base-100 rounded-2xl shadow-xl overflow-hidden">

        <main className="flex-1 flex flex-col min-w-0">

          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-base-300">
            <div className="flex items-center gap-3">
              <div className="avatar online">
                <div className="w-12 rounded-full">
                  <img src="https://cdn.dribbble.com/userupload/25717160/file/original-f75ee7dc122db050109656b49e23a943.jpg" alt="User" />
                </div>
              </div>

              <div>
                <h3 className="font-bold">HiveMind</h3>
                <p className="text-xs text-success">Online</p>
              </div>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-5 bg-base-200/50">

            {message && (
              <div className="chat chat-end">
                <div className="chat-bubble chat-bubble-primary">
                  {message}
                </div>
              </div>
            )}

            {loading ? (
              <Loading />
            ) : reply && (
              <div className="flex justify-start">
    <div className="max-w-[85%] bg-base-100 border border-base-300 px-5 py-4 rounded-2xl rounded-bl-sm shadow-sm">
      <p className="text-sm leading-7 whitespace-pre-wrap break-words">
        {reply}
      </p>
    </div>
  </div>
            )}

          </div>

          {/* Message Form */}
          <div className="p-4 border-t border-base-300">
            <form onSubmit={sendMessage} className="flex items-center gap-2">

              <textarea
                placeholder="Type your message..."
                className="textarea textarea-bordered flex-1 min-w-0 resize-none"
                rows={1}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />

              <button
  type="submit"
  disabled={loading || !message.trim()}
  className="btn btn-primary"
>
  {loading ? (
    <>
      <span className="loading loading-spinner loading-sm"></span>
      Sending...
    </>
  ) : (
    <>
      Send
      <i className="fa-solid fa-paper-plane ml-2"></i>
    </>
  )}
</button>

            </form>
          </div>

        </main>
      </div>
    </div>
  );
};

export default AiChat;
