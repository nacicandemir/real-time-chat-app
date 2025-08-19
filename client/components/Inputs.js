import { useRef, useState } from "react";
import Image from "next/image";
import { send, upload } from "@/assets";

const Inputs = ({ user, socket, setChat }) => {
  const [input, setInput] = useState("");

  const uploadInput = useRef(null);

  const sendMessage = () => {
    if (input) {
      const msg = { content: input, type: "text", user };
      socket.emit("send_message", msg);
      socket.emit("user_typing", { user: user.name, typing: false });
      setChat((prev) => [...prev, msg]);
      setInput("");
    } else {
      uploadInput.current.click();
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file.type === "image/jpeg" || file.type === "image/png") {
      const img = URL.createObjectURL(file);
      const msg = { content: img, type: "image", user };
      setChat((prev) => [...prev, msg]);
      socket.emit("send_message", msg);
    }
  };

  const userTyping = (e) => {
    setInput(e.target.value);
    socket.emit("user_typing", {
      user: user.name,
      typing: e.target.value ? true : false,
    });
  };

  return (
    <div className="md:w-[78%] w-full absolute bottom-0 left-0 right-0 mx-auto px-3 py-2 sm:px-6 sm:py-3 bg-slate-900/70 backdrop-blur-md border-t border-white/10 flex items-center gap-1.5">
      <input
        type="file"
        className="hidden"
        onChange={(e) => handleImageUpload(e)}
        ref={uploadInput}
      />
      <input
        className="flex-1 focus:outline-none rounded-xl bg-slate-800/60 px-4 py-3 text-sm sm:text-base text-white placeholder-slate-400 outline-none focus:ring-2 focus:ring-indigo-500"
        type="text"
        placeholder="Enter your message"
        value={input}
        onChange={(e) => userTyping(e)}
        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
      />
      <button
        className="shrink-0 rounded-xl bg-gradient-to-tr from-indigo-600 to-fuchsia-600 p-3 hover:opacity-90 transition"
        onClick={sendMessage}
      >
        <Image
          src={input ? send : upload}
          className="w-5 sm:w-6"
          alt="send"
          height={20}
          width={20}
        />
      </button>
    </div>
  );
};

export default Inputs;
