import { Heading } from "../components/Heading";
import { SubHeading } from "../components/SubHeading";
import { InputBox } from "../components/InputBox";
import { Button } from "../components/Button";
import { BottomWarning } from "../components/BottomWarning";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export function Signin() {
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate();

    return (
        <div className="flex justify-center items-center h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-2xl shadow-lg w-80">

                <Heading label={"Signin"} />
                <SubHeading label={"Enter your details to login"} />

                <InputBox onChange={(e) => setUsername(e.target.value)} label={"Username"} />
                <InputBox onChange={(e) => setPassword(e.target.value)} label={"Password"} />

                <Button label={"Sign in"} onClick={async () => {

                    const res = await axios.post("http://localhost:3000/api/v1/user/signin", {
                        username,
                        password
                    });

                    if (res.data.token) {
                        localStorage.setItem("token", res.data.token);
                        navigate("/dashboard");
                    } else {
                        alert("Invalid username or password");
                    }

                }} />

                <BottomWarning label={"Don't have an account?"} buttonText={"Sign up"} to={"/signup"} />
            </div>
        </div>
    )
}