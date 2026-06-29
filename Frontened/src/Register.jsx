import { useState } from "react";
import API from "./api";

export default function Register({ setPage }) {

    const [form, setForm] = useState({
        username: "",
        age: "",
        email: "",
        password: ""
    });

    const [msg, setMsg] = useState("");

    const register = async () => {

        if (
            !form.username ||
            !form.age ||
            !form.email ||
            !form.password
        ) {
            setMsg("All fields are required");
            return;
        }

        try {

            // SEND DATA TO BACKEND (OTP WILL BE SENT)
            await API.post("/auth/register", form);

            setMsg("OTP sent to email");

            // MOVE TO OTP PAGE
            setTimeout(() => {
                setPage("verify");
            }, 1000);

        } catch (err) {
            setMsg(err.response?.data?.message || "Register failed");
        }
    };

    return (
        <div style={styles.page}>

            <div style={styles.card}>

                <h2 style={styles.title}>Create Account</h2>

                <p style={styles.subtitle}>
                    Verify your email using OTP
                </p>

                <input
                    style={styles.input}
                    placeholder="Username"
                    value={form.username}
                    onChange={(e) =>
                        setForm({ ...form, username: e.target.value })
                    }
                />

                <input
                    style={styles.input}
                    placeholder="Age"
                    type="number"
                    value={form.age}
                    onChange={(e) =>
                        setForm({ ...form, age: e.target.value })
                    }
                />

                <input
                    style={styles.input}
                    placeholder="Email"
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                    }
                />

                <input
                    style={styles.input}
                    placeholder="Password"
                    type="password"
                    value={form.password}
                    onChange={(e) =>
                        setForm({ ...form, password: e.target.value })
                    }
                />

                {msg && (
                    <p style={styles.msg}>{msg}</p>
                )}

                <button
                    style={styles.button}
                    onClick={register}
                >
                    Send OTP
                </button>

                <button
                    style={styles.link}
                    onClick={() => setPage("login")}
                >
                    Already have an account? Login
                </button>

            </div>
        </div>
    );
}

/* 🎨 STYLES */
const styles = {

    page: {
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
    },

    card: {
        width: 360,
        padding: 30,
        borderRadius: 16,
        background: "#fff",
        boxShadow: "0 12px 30px rgba(0,0,0,0.2)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 14
    },

    title: {
        margin: 0,
        fontSize: 22,
        fontWeight: "600"
    },

    subtitle: {
        fontSize: 13,
        color: "#666",
        marginTop: -8
    },

    input: {
        padding: 12,
        borderRadius: 8,
        border: "1px solid #ddd",
        width: "100%",
        fontSize: 14
    },

    button: {
        padding: 12,
        background: "#4f46e5",
        color: "white",
        border: "none",
        borderRadius: 8,
        cursor: "pointer",
        width: "100%",
        fontWeight: "600"
    },

    link: {
        background: "transparent",
        border: "none",
        color: "#4f46e5",
        cursor: "pointer",
        fontSize: 13
    },

    msg: {
        fontSize: 13,
        color: "green"
    }
};