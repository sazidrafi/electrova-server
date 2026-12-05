import { connectToMongoDB } from "./config/db";
import config from "./config/env";
import app from "./app";

const main = async () => {
  await connectToMongoDB();

  app.listen(config.port, () => {
    console.log(`Example app listening on port ${config.port}`);
  });
};

main();
