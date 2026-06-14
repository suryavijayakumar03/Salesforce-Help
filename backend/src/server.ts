import { app } from "./app.js";

const port = Number(process.env.PORT || 4000);
const server = app.listen(port, () => {
  console.log(`Lightning CRM API running on http://localhost:${port}`);
});

server.on("error", (error: NodeJS.ErrnoException) => {
  if (error.code === "EADDRINUSE") {
    console.error(`Port ${port} is already in use. Stop the existing backend or set PORT to another value.`);
    console.error(`Example: PORT=4001 npm run dev`);
    process.exit(1);
  }
  throw error;
});
