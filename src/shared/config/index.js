import "dotenv/config"

function required(key) {
    const val = process.env[key]
    if (!val) {
        throw new Error("MISSING ENVIRONMENT VARIABLE")
    }

    return val
}

const env = {
    port: process.env.PORT || 4000,
    env: process.env.ENV || "development",
    db: {
        mongo_uri: required("MONGO_URI")
    },
    redis: {
        redis_url: required("REDIS_URL")
    }
}

export default env