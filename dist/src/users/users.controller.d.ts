import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    getMe(req: any): import("../generated/prisma/models").Prisma__UserClient<{
        id: string;
        name: string;
        email: string;
        createdAt: Date;
    }, null, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../generated/prisma/internal/prismaNamespace").GlobalOmitConfig;
    }>;
    findAll(): import("../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        id: string;
        name: string;
        email: string;
        createdAt: Date;
    }[]>;
    findOne(id: string): import("../generated/prisma/models").Prisma__UserClient<{
        id: string;
        name: string;
        email: string;
        createdAt: Date;
    }, null, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../generated/prisma/internal/prismaNamespace").GlobalOmitConfig;
    }>;
}
