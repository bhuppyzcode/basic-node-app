import errorHandler from "./middlewares/error.middleware.js";
import router from "./routes/index.routes.js";
import app from "./app.js";
import chalk from "chalk";

const PORT = process.env.PORT

app.use("/api/v1", router);
app.use(errorHandler);

app.listen(PORT, (error) => {
  // eslint-disable-next-line no-console
  console.info(chalk.cyan(`App is up and running on the port: ${PORT}`))
  // eslint-disable-next-line no-console
  console.assert(!error, chalk.red(`Error occurred while app starting : ${error}`))
});