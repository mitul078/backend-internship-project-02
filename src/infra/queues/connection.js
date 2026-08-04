import { Redis } from "ioredis"
import env from "../../shared/config/index.js"

const connection = new Redis(env.redis.redis_url, {
    maxRetriesPerRequest: null
})

export default connection