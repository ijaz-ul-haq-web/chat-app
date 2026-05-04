"use client";

const users = ["Ali", "Ahmed"];

export default function ChatSidebar({ setSelectedUser, selectedUser }) {
    return (
        <div className="w-1/4 bg-gray-100 p-4">
            <h2 className="text-xl text-xl font-bold mb-4">Chats</h2>

            {users.map((user) => (
                <div key={user} 
                className={`p-2 bg-white rounded cursor-pointer hover:bg-gray-200 mb-2
                ${selectedUser === user ? "bg-blue-500 text-gray-400" : "bg-white"}`}
                onClick={() => setSelectedUser(user)}>{user}</div>
            ))}
            
        </div>
    );
}