import express from "express";
import { getProductsPromise } from "./api/products.js";
import {Redis} from "ioredis";

const app = express();

app.get("/", (req, res) => {
  res.send("Working");
});

app.get("/products", async (req, res) => {
  const product = await getProductsPromise();
  console.log(product)
  res.send(product);
});

app.listen(4000, () => {
  console.log("server is running on port 4000");
});
