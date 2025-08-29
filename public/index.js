const input = document.getElementById("message");
const send = document.getElementById("sendBtn");
const allMessages = document.getElementById("messages");

const socket = io();

socket.on("server-message", (data) => {
  const p = document.createElement("p");
  p.innerText = `${data.clientId} - ${data.data}`;
  allMessages.appendChild(p);
});

send.addEventListener("click", () => {
  const message = input.value;
  console.log(message);

  socket.emit("user-message", { data: message, clientId: socket.id });
});
