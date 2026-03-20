"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
exports.default = {
    schema: "prisma/schema.prisma",
    datasource: {
        url: process.env.DATABASE_URL ?? "postgresql://user:password@localhost:5432/angelnadar",
    },
};
//# sourceMappingURL=prisma.config.js.map