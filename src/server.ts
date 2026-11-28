import app from "./app";
import config from "./config/env";

const port = config.port || 4000
app.listen(port, () => {
    console.log(`Server is listerning on port: ${port}`);
})