import { PrismaService } from "../prisma/prisma.service";
export declare class UsersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findById(id: string): import("../generated/prisma/models").Prisma__UserClient<{
        email: string;
        name: string;
        id: string;
        createdAt: Date;
    }, null, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../generated/prisma/internal/prismaNamespace").GlobalOmitConfig;
    }>;
    findAll(): import("../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        email: string;
        name: string;
        id: string;
        createdAt: Date;
    }[]>;
}
