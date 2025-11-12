module.exports = {
  uiPort: process.env.PORT || 1880,
  httpAdminRoot: "/admin",
  httpNodeRoot: "/",
  httpNodeCors: {
    origin: "*",
    methods: "GET,PUT,POST,DELETE,OPTIONS",
    allowedHeaders: "Content-Type, Authorization, X-Request-Id, X-Api-Key"
  },
  contextStorage: {
    default: { module: "memory" },
    file:    { module: "localfilesystem" }
  },
  functionExternalModules: true,

  // (Khuyên) Khoá trang admin bằng basic auth (bật khi cần):
  // adminAuth: {
  //   type: "credentials",
  //   users: [
  //     { username: "admin", password: "<BCRYPT_HASH>", permissions: "*" }
  //   ]
  // },

  // (Tuỳ chọn) Khoá tất cả HTTP nodes:
  // httpNodeAuth: { user: "apiuser", pass: "<BCRYPT_HASH>" },
};
