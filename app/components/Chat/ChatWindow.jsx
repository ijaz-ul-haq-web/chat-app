"use client";
import { useEffect, useState } from "react";
import MessageBubble from "./MessageBubble";
import MessageInput from "./MessageInput";
import socket from "@/lib/socket";

export default function ChatWindow({ selectedUser }) {
  const [messages, setMessages] = useState([]);
  const [currentUser, setCurrentUser] = useState("");

  // 1. Initial Prompt to set user
  useEffect(() => {
    const name = prompt("Apna Naam Likhein (e.g., Ahmad or Ali):");
    if (name) {
      setCurrentUser(name);
      console.log("Setting user to:", name);
    }
  }, []);

  // 2. Join Socket Room when currentUser is set
  useEffect(() => {
    if (currentUser) {
      // Agar socket already connected hai tu join kro
      if (socket.connected) {
        socket.emit("join", currentUser);
        console.log("Joined as:", currentUser);
      } else {
        // Agar connect nahi hua tu connection ka wait kro
        socket.on("connect", () => {
          socket.emit("join", currentUser);
          console.log("Joined as (after connect):", currentUser);
        });
      }
    }

    // Cleanup to avoid multiple listeners
    return () => {
      socket.off("connect");
    };
  }, [currentUser]);

  // 3. Receive Messages
  useEffect(() => {
    socket.on("receive_message", (data) => {
      console.log("New Message Received:", data);
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socket.off("receive_message");
    };
  }, []);

  const sendMessage = (text) => {
    if (!text || !currentUser) return;

    const msg = {
      text,
      sender: currentUser,
      receiver: selectedUser,
      time: new Date().toLocaleTimeString(),
    };

    socket.emit("send_message", msg);
    setMessages((prev) => [...prev, msg]);
  };

  return (
    <div className="w-3/4 flex flex-col justify-between h-full bg-white">
      <div className="p-4 flex-1 overflow-y-auto">
        <h2 className="text-sm text-gray-500 mb-4">Logged in as: {currentUser}</h2>
        {messages.map((msg, i) => (
          <MessageBubble key={i} message={msg} currentUser={currentUser} />
        ))}
      </div>
      <MessageInput sendMessage={sendMessage} />
    </div>
  );
}