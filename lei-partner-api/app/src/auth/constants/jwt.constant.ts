export default{
    accessSecret: process.env.JWT_ACCESS_SECRET || "secret-key",
    refreshSecret: process.env.JWT_REFRESH_SECRET || "secret-key"
}