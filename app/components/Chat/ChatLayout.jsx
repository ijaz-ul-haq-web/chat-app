"use client";
import { useState } from "react";
import ChatSidebar from "./ChatSidebar";
import ChatWindow from "./ChatWindow";

export default function ChatLayout() {
    const [selectedUser, setSelectedUser] = useState("Ahmad");

    return (
        <div className="flex h-screen">
            <ChatSidebar
            setSelectedUser={setSelectedUser} 
            selectedUser={selectedUser} />
            <ChatWindow
            selectedUser={selectedUser} />
        </div>
    );
}