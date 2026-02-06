import app from "./app.js";

const PORT = process.env.PORT || 4000;
const nodeENV = process.env.NODE_ENV;

async function startServer() {
    try {
        app.listen(PORT, () => {
            console.log(`Server is running on http:localhost:${PORT}`);
            console.log(`Environment: ${nodeENV}`);
        });
    } catch (error) {
        console.log(error);
    }
}

startServer();
