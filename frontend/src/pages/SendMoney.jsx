import { useState } from "react";
import { Heading } from "../components/Heading";
import { SubHeading } from "../components/SubHeading";
import { InputBox } from "../components/InputBox";
import { Button } from "../components/Button";
import { useSearchParams } from "react-router-dom";
import axios from "axios";


export function SendMoney({ user, onClose }) {
    const [searchParams] = useSearchParams();
    const id = searchParams.get("id");
    const name = searchParams.get("name");

    const [amount, setAmount] = useState(0);

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">

            <div className="bg-white p-6 rounded-2xl shadow-lg w-80">

                <Heading label={"Send Money"} />
                <SubHeading label={`Send money to ${name.toUpperCase()}`} />

                {/* User Avatar */}
                <div className="flex justify-center mt-4">
                    <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-lg font-semibold">
                        {name[0].toUpperCase()}
                    </div>
                </div>

                {/* Amount Input */}
                <InputBox
                    label={"Amount"}
                    placeholder={"Enter amount"}
                    onChange={(e) => setAmount(e.target.value)}
                />

                {/* Send Button */}
                <Button label={"Send Money"} onClick={async () => {
                    try {
                        await axios.post(
                            "http://localhost:3000/api/v1/account/transfer",
                            {
                                to: id,
                                amount: Number(amount)
                            },
                            {
                                headers: {
                                    Authorization: "Bearer " + localStorage.getItem("token")
                                }
                            }
                        );

                        alert("Payment successful");

                    } catch (error) {
                        alert(error.response?.data?.message || "Payment failed");
                    }
                }} />


            </div>
        </div>
    )
}