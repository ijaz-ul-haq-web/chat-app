"use client";
import { useState } from "react";

export default function MessaeInput({ sendMessage }) {
    const [text, setText] = useState("");

    const handleSend = () => {
        if (!text.trim()) return;
        sendMessage(text);
        setText("");
    };

    return(
        <div className="p-4 flex border-t bg-white">
            <input type="text" value={text} 
            onChange={(e) => setText(e.target.value)} 
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            className="flex-1 mr-2 rounded border px-3 py-2" 
            placeholder="Type a message..." />
            <button onClick={handleSend}
             className="bg-blue-500 text-white px-4 py-2 rounded">Send</button>
        </div>
    );
}