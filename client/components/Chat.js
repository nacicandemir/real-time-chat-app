'use client'
import { new_user } from "@/assets";
import Image from "next/image";

const Chat = ({ chat, user, typing }) => {

  const scroller = useRef(null);

  useEffect(() => {
    if (!scroller.current) return;

    scroller.current.scrollIntoView({
      behavior: "smooth",
      block: "end",
      inline: "nearest",
    });
  },[chat])
  
  return (
    <div className="h-full md:pt-2 flex flex-col min-h-0">
      <div
        className="flex-1 md:w-[78%] w-full mx-auto max-h-screen rounded-md
          bg-slate-800/60 backdrop-blur-md border border-white/10
          flex flex-col min-h-0"
      >
        <div className="flex-1 overflow-auto pt-2 md:pt-6 pb-24">
          {chat.map((message, index) => {
            const sender = message && message.user;
            const own =
              sender && user && sender.id && user.id && sender.id === user.id;
            return (
              <Message
                key={message && message.id ? message.id : index}
                {...message}
                own={!!own}
              />
            );
          })}
          <div ref={scroller} className="pb-2 md:pb-6" />
        </div>
        <div className="h-6 px-3 mb-15 md:mb-22">
          {typing.length > 0 && (
            <>
              <span className="text-xl bg-blue-600 text-white rounded-full py-1 px-3 mr-1 text-center">
                {typing.map(name => name.charAt(0).toUpperCase()).join(" , ")}
              </span>
              <span className="text-xs text-white/70 italic bg-white/5 px-2 py-0.5 rounded-md">
                {typing.join(", ")} {typing.length > 1 ? "are" : "is"} typing...
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const Message = ({ content, own, type = "text", user: sender }) => {
  if (type === "server") {
    return (
      <>
        <p className="flex justify-center my-2">
          <span className="flex flex-col-2 gap-1 text-xs px-3 py-1 rounded-full bg-white/10 text-white/70">
            <Image
              src={new_user}
              className={`rounded-md`}
              alt="new_user"
              height={19}
              width={19}
            />
            {content}
          </span>
        </p>
      </>
    );
  }

  return (
    <p
      className={`message flex m-3 md:m-2 ${
        own ? "justify-end" : "justify-start"
      }`}
    >
      <span
        className={`max-w-[80%] sm:max-w-[70%] rounded-2xl sm:mx-3 text-sm md:text-base shadow-md select-none
          ${type === "text" ? "px-6 py-3" : "px-2 py-2"}
          ${own ? "bg-teal-500 text-white" : "bg-white/20 text-white/90"}`}
      >
        {type === "text" ? (
          <span className="select-text">{content}</span>
        ) : (
          <img
            src={content}
            alt="image"
            height={400}
            width={400}
            className="rounded-md"
          />
        )}
      </span>

      <span className="self-end">
        <span className="text-xs text-white/60">
          {own ? "You" : sender && sender.name}
        </span>
      </span>
    </p>
  );
};

export default Chat;
