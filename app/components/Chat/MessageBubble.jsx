export default function MessageBubble({ message, currentUser }) {
    const isMe = message.sender === currentUser;

    return(
        <div className={`flex ${isMe ? "justify-end" : "justify-start"} mb-2`}>
            <div>
                <div
            className={`px-4 py-2 rounded-lg max-w-xs ${
                isMe ? "bg-blue-500 text-white" : "bg-gray-300"
            }`}>{message.text}</div>
            <span className="text-xs text-gray-400">{message.time}</span>
        </div>
        </div>
    );
}