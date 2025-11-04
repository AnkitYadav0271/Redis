import express from "express";
import { getProductDetails, getProductsPromise } from "./api/products.js";
import Redis from "ioredis";
import { cachedProduct, rateLimiting } from "./redis.js";

const app = express();
export const redis = new Redis({
  host: "redis-12627.c84.us-east-1-2.ec2.redns.redis-cloud.com",
  port: 12627,
  password: "UL5jJDHSbII6V2NXQarDfMz03Z1LXhF5",
});

redis.on("connect", () => {
  console.log("Connected to redis the fastest database ever");
});

app.get("/", rateLimiting({limit:10,key:"home",timer:60}), async (req, res) => {
  //* How we can apply rate limit for example we want to limit one user to hit less than 30 times in 1 second
  //? we have to get the ip address of the user and check what is the number of hits he had made in 1 sec
  res.send(`Working with`);
});

app.get("/products",rateLimiting({limit:10,key:"home",timer:60}), cachedProduct(), async (req, res) => {
  const product = await getProductsPromise();
  redis.set("products", JSON.stringify(product));
  res.send(product);
});

app.get("/products/:id",rateLimiting({limit:10,key:"home",timer:60}), async (req, res) => {
  const { id } = req.params;
  const key = `product:${id}`;
  let details = await redis.get(key);
  if (details) {
    return res.json({ detail: JSON.parse(details) });
  }

  details = await getProductDetails(id);
  redis.set(key, JSON.stringify(details));
  return res.json(details);
});

app.get("/products/orders/:id",rateLimiting({limit:10,key:"home",timer:60}), (req, res) => {
  const { id } = req.params;
  const key = `product:${id}`;
  redis.del(key);
  return res.json(`Your order of product :${id} was successful`);
});

app.listen(4000, () => {
  console.log("server is running on port 4000");
});
