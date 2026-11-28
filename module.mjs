// @ts-check
import { appRoot } from "@prisma/composer";
import nodeXhttpService from "./service.mjs";

export default appRoot("sxh", ({ provision }) => {
  provision(nodeXhttpService, { id: "nodexhttp" });
});
