import { useState } from "react";
import API from "./api";
import ReCAPTCHA from "react-google-recaptcha";

export default function Login({ setAuth, setPage }) {

    const [form, setForm] = useState({
        username: "",
        password: ""
    });

    const [msg, setMsg] = useState("");
    const [captcha, setCaptcha] = useState(null);

    const login = async () => {

        if (!captcha) {
            setMsg("Please verify captcha");
            return;
        }

        if (!form.username || !form.password) {
            setMsg("Username and password required");
            return;
        }

        try {
            const res = await API.post("/auth/login", form);

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("username", res.data.username);

            setAuth(true);

        } catch (err) {
            setMsg(err.response?.data?.message || "Login failed");
        }
    };

    return (
        <div style={styles.page}>

            <div style={styles.card}>

                <h2 style={styles.title}> Welcome Back</h2>
                <p style={styles.subtitle}>Login to continue</p>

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
                    type="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={(e) =>
                        setForm({ ...form, password: e.target.value })
                    }
                />

                {msg && <p style={styles.error}>{msg}</p>}

                <div style={styles.captcha}>
                    <ReCAPTCHA
                        sitekey="6Leo8fEsAAAAAMmaHVQ8OPYx3KVrv2lyrqciQsMc"
                        onChange={(value) => setCaptcha(value)}
                    />
                </div>

                <button style={styles.button} onClick={login}>
                    Login
                </button>

                <button
                    style={styles.link}
                    onClick={() => setPage("register")}
                >
                    Create New Account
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
        alignItems: "center",
        // background: "linear-gradient(135deg, #667eea, #764ba2)"
    },

   card: {
    width: 350,
    padding: 30,
    borderRadius: 15,
    background: "white",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",   // ✅ IMPORTANT
    gap: 15
},

    title: {
        margin: 0,
        textAlign: "center",
        fontSize: 24
    },

    subtitle: {
        textAlign: "center",
        color: "gray",
        marginTop: -10
    },

    input: {
        padding: 12,
        borderRadius: 8,
        border: "1px solid #ddd",
        outline: "none",
        fontSize: 14
    },

  button: {
    width: "95%",
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "500",
    color: "white",
    backgroundColor: "#4f46e5",
},

    link: {
        background: "transparent",
        border: "none",
        color: "#4f46e5",
        cursor: "pointer"
    },

    error: {
        color: "red",
        fontSize: 13,
        textAlign: "center"
    },

    captcha: {
        display: "flex",
        justifyContent: "center"
    }
};