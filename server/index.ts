import express from "express";
import { createServer } from "http";

const app = express();
const httpServer = createServer(app);

app.use(express.static("public"));

const port = parseInt(process.env.PORT || "5000", 10);
httpServer.listen({ port, host: "0.0.0.0" }, () => {
  console.log(`serving static files from /public on port ${port}`);
});
