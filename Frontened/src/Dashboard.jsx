import { useEffect, useState } from "react";
import API from "./api";

export default function Dashboard({ setAuth }) {

    const [users, setUsers] = useState([]);
    const username = localStorage.getItem("username");

    const load = async () => {
        const res = await API.get("/users");
        setUsers(res.data);
    };

    useEffect(() => {
        load();
    }, []);

    const logout = () => {
        localStorage.clear();
        setAuth(false);
    };

    const deleteUser = async (id) => {
        await API.delete(`/users/${id}`);
        load();
    };

    return (
        <div style={styles.page}>

            <div style={styles.container}>

                {/* HEADER */}
                <div style={styles.header}>
                    <h2>👋 Welcome, {username}</h2>
                    <button style={styles.logout} onClick={logout}>
                        Logout
                    </button>
                </div>

                {/* TABLE */}
                <div style={styles.tableWrapper}>
                    <table style={styles.table}>

                        <thead>
                            <tr>
                                <th>Username</th>
                                <th>Email</th>
                                <th>Age</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {users.map((u) => (
                                
                                <tr key={u.id} style={styles.row} >
                                     
                                    <td>{u.username}</td>
                                    <td>{u.email}</td>
                                    <td>{u.age}</td>

                                    <td>
                                        <button style={styles.edit}>
                                            Edit
                                        </button>

                                        <button
                                            style={styles.delete}
                                            onClick={() => deleteUser(u.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>

            </div>
        </div>
    );
}

/* 🎨 STYLES */
const styles = {

    page: {
        minHeight: "100vh",
        background: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
        color:"black"
    },

    container: {
        width: "90%",
        maxWidth: 900,
        borderRadius: 15,
        padding: 20,
        boxShadow: "0 10px 30px rgba(0,0,0,0.3)"
    },

    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 20
    },

    logout: {
        background: "#ff4d4d",
        color: "white",
        border: "none",
        padding: "8px 15px",
        borderRadius: 8,
        cursor: "pointer"
    },

    tableWrapper: {
        overflowX: "auto"
    },

    table: {
        width: "100%",
        borderCollapse: "collapse",
        textAlign: "center"
    },

    row: {
        borderBottom: "1px solid #eee"
    },

    edit: {
        background: "#4CAF50",
        color: "white",
        border: "none",
        padding: "6px 12px",
        marginRight: 8,
        borderRadius: 6,
        cursor: "pointer"
    },

    delete: {
        background: "#f44336",
        color: "white",
        border: "none",
        padding: "6px 12px",
        borderRadius: 6,
        cursor: "pointer"
    }
};