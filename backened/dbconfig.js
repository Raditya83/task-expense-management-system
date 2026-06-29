import sql from "mssql/msnodesqlv8.js";

console.log("DB FILE UPDATED");

const config = {
    connectionString:
        "Driver={ODBC Driver 18 for SQL Server};" +
        "Server=LAPTOP-460;" +
        "Database=abcd;" +
        "Trusted_Connection=Yes;" +
        "Encrypt=no;" +
        "TrustServerCertificate=yes;",

    driver: "msnodesqlv8"
};

const connectDB = async () => {
    try {
        await sql.connect(config);
        console.log("✅ MSSQL Connected");
    } catch (err) {
        console.dir(err, { depth: null });
    }
};

export { sql, connectDB };