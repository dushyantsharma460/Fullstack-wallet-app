import { useEffect, useState } from "react";
import axios from "axios";

export function Appbar() {
    const [name, setName] = useState("");

    useEffect(() => {
        axios.get("http://localhost:3000/api/v1/user/me", {
            headers: {
                Authorization: "Bearer " + localStorage.getItem("token")
            }
        }).then(res => {
            setName(res.data.name);
        });
    }, []);

    return (
        <div className="flex justify-between items-center p-4 bg-white shadow">
            
            <h1 className="text-lg font-bold">PayTM App</h1>

            <div className="flex items-center gap-4">
                
                {/* User Name */}
                <span className="font-medium">
                    Hello, {name}
                </span>

                {/* Logout */}
                <button onClick={() => {
                    localStorage.removeItem("token");
                    window.location.href = "/signin";
                }} className="bg-red-500 text-white px-3 py-1 rounded">
                    Logout
                </button>

            </div>
        </div>
    )
}