// @ts-check
import node from "@prisma/composer/node";
import { compute } from "@prisma/composer-prisma-cloud";

export default compute({
  name: "node-xhttp",
  deps: {},
  build: node({ module: import.meta.url, entry: "app.js", dependencies: "external" }),
});
