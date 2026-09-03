import dotenv
    from "dotenv";

import app
    from "./app.js";

import pool
    from "./config/db.js";


dotenv.config();


const PORT =
    process.env.PORT ||
    5000;


async function startServer() {

    try {

        const connection =
            await pool.getConnection();


        console.log(
            "✅ Database connected successfully!"
        );


        connection.release();


        app.listen(
            PORT,
            "0.0.0.0",
            () => {

                console.log(
                    `🚀 Server running on port ${PORT}`
                );

            }
        );

    } catch (error) {

        console.error(
            "❌ Database connection failed"
        );


        console.error(
            error
        );


        /*
            Stop the deployment instead
            of leaving a broken server
            process running.
        */
        process.exit(1);

    }

}


startServer();