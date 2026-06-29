import { useState } from "react";
import API from "./api";

export default function VerifyOtp({ setPage }) {

    const [form, setForm] = useState({
        email: "",
        otp: ""
    });

    const [msg, setMsg] = useState("");

    const verify = async () => {
        try {

            await API.post("/auth/verify-otp", {
                email: form.email,
                otp: form.otp
            });

            setMsg("Verified successfully");

            setTimeout(() => {
                setPage("login");
            }, 1000);

        } catch (err) {
            setMsg(err.response?.data?.message);
        }
    };

    return (
        <div style={{ textAlign: "center" }}>

            <h2>Verify OTP</h2>

           

            <input
                placeholder="OTP"
                onChange={(e) =>
                    setForm({ ...form, otp: e.target.value })
                }
            />

            <button onClick={verify}>
                Verify OTP
            </button>

            <p>{msg}</p>

        </div>
    );
}