import { Appbar } from "../components/Appbar";
import { Balance } from "../components/Balance";
import { Users } from "../components/Users";
import { useEffect, useState } from "react";
import axios from "axios";

export function Dashboard() {
    const [balance, setBalance] = useState(0);

    useEffect(() => {
        axios.get("http://localhost:3000/api/v1/account/balance", {
            headers: {
                Authorization: "Bearer " + localStorage.getItem("token")
            }
        }).then(res => {
            setBalance(res.data.balance);
        });
    }, []);

    return (
        <div className="min-h-screen bg-gray-100">
            <Appbar />
            <div className="max-w-4xl mx-auto p-6">
                <Balance value={balance} />
                <Users />
            </div>
        </div>
    )
}