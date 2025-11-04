import { redis } from "./index.js";

export const cachedProduct = () => async (req, res, next) => {
  const isProductExist = await redis.exists("products");
  if (isProductExist) {
    const product = await redis.get("products");
    return res.json({ product: JSON.parse(product) });
  }

  next();
};


export const rateLimiting = ({limit=10,timer=60,key})=> async(req,res,next) =>{
    const clientIp = req.headers["x-forwarded-for"] || req.socket.remoteAddress;
      let fullKey = `${clientIp}:${key}:request_count`;
    
      const reqCount = await redis.incr(key);
      if (reqCount === 1) await redis.expire(fullKey, timer);
      if (reqCount > limit) {
        const ttl = await redis.ttl(fullKey);
        return res
          .status(429)
          .send(`To many request please try after ${ttl} seconds`);
        
      }
      next();
}