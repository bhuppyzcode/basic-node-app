import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __pathname = dirname(__filename);
const databasePath = join(__pathname, "database");

// Configure the connection for the database used by the application.
const database = function () { return databasePath }

export default database;