import { useState, useEffect } from "react";

import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";
import VerifyOtp from "./VerifyOtp";

function App() {

    const [auth, setAuth] = useState(false);
    const [page, setPage] = useState("login");

    useEffect(() => {
        const token = localStorage.getItem("token");
        setAuth(!!token);
    }, []);

    if (auth) {
        return <Dashboard setAuth={setAuth} />;
    }
        if (page === "verify") {
        return <VerifyOtp setPage={setPage} />;
    }

    return (
        <>
            {page === "login" ? (
                <Login
                    setAuth={setAuth}
                    setPage={setPage}
                />
            ) : (
                <Register
                    setPage={setPage}
                />
            )}
        </>
    );
}

export default App;