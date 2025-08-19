"use client";
import { io } from "socket.io-client";
import { useEffect, useRef, useState } from "react";
import { Chat, Inputs, SignUp } from "@/components";
import { new_user } from "@/assets";

const socket = io("http://localhost:3001");

export default function Home() {
  const [chat, setChat] = useState([]);
  const [typing, setTyping] = useState([]);
  const [input, setInput] = useState("");

  const user = useRef(null);

  useEffect(() => {
    socket.on("receive_message", (msg) => {
      const safeMsg = { type: "text", ...msg };
      setChat((prev) => [...prev, safeMsg]);
    });

    socket.on("user_typing", (data) => {
      setTyping((prev) => {
        if (data.typing === false) return prev.filter((u) => u !== data.user);
        return prev.includes(data.user) ? prev : [...prev, data.user];
      });
    });

    socket.on("new_user", (newUser) => {
      setChat((prev) => [
        ...prev,
        { content: `${newUser} joined`, type: "server"},
      ]);
    });

    return () => {
      socket.off("receive_message");
      socket.off("user_typing");
      socket.off("new_user");
    };
  }, []);

  return (
    <main className="h-screen w-screen bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 text-white">
      {user.current ? (
        <>
          <Chat user={user.current} chat={chat} typing={typing} />
          <Inputs setChat={setChat} user={user.current} socket={socket} />
        </>
      ) : (
        <SignUp user={user} socket={socket} input={input} setInput={setInput} />
      )}
    </main>
  );
}
