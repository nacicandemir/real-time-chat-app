

const SignUp = ({ user, socket, input, setInput }) => {

  const addUser = () => {
    setInput("");
    user.current = {name: input, id: socket.id};
    socket.emit("new_user", {user: input});
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <div className="text-center grid grid-rows-3 gap-2 p-8 rounded-md backdrop-blur-lg border-white/30">
        <h1 className="text-4xl font-bold text-white select-none">
          Welcome to ChatApp
        </h1>
        <p className="text-lg text-white/80 select-none">
          Please enter your name to join the chat
        </p>
        <input
          type="text"
          placeholder="Enter your name"
          className="p-2 rounded-md bg-white/10 text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addUser()}
        />
        <button
          disabled={!input}
          className={`w-full text-lg px-3 py-2 font-bold text-white rounded-md select-none ${
            input
              ? "bg-teal-500 hover:bg-teal-600 transition cursor-pointer"
              : "bg-gray-600"
          }`}
          onClick={addUser}
        >
          Join Chat
        </button>
      </div>
    </div>
  );
};

export default SignUp;
