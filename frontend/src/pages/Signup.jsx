import { Heading } from "../components/Heading";
import { SubHeading } from "../components/SubHeading";
import { InputBox } from "../components/InputBox";
import { Button } from "../components/Button";
import { BottomWarning } from "../components/BottomWarning";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export function Signup() {

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [name, setName] = useState("")
    const navigate = useNavigate();

    return (
        <div className="flex justify-center items-center h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-2xl shadow-lg w-80">

                <Heading label={"Signup"} />
                <SubHeading label={"Create a new account"} />

                <InputBox onChange={(e) => {
                    setUsername(e.target.value);
                }} label={"Username"} placeholder={"Enter username"} />

                <InputBox onChange={(e) => {
                    setPassword(e.target.value)
                }} label={"Password"} placeholder={"Enter password"} />

                <InputBox onChange={(e) => {
                    setName(e.target.value)
                }} label={"Name"} placeholder={"Enter your name"} />

                <Button label={"Sign up"} onClick={async () => {
                    try {
                        const response = await axios.post("http://localhost:3000/api/v1/user/signup", {
                            name,
                            username,
                            password
                        });

                        localStorage.setItem("token", response.data.token);
                        navigate("/dashboard");

                    } catch (err) {
                        
                        if (err.response) {
                            alert(err.response.data.msg || "Signup failed");
                        } else {
                            alert("Server error");
                        }
                    }
                }} />

                <BottomWarning
                    label={"Already have an account?"}
                    buttonText={"Sign in"}
                    to={"/signin"}
                />
            </div>
        </div>
    )
}