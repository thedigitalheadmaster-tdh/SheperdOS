import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { ConfigService } from '@nestjs/config';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { tenancyExtension } from './prisma-tenancy.extension';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
    private _extendedClient: any;

    constructor(config: ConfigService) {
        const pool = new Pool({ connectionString: config.get('DATABASE_URL') });
        const adapter = new PrismaPg(pool);
        super({ adapter });

        this._extendedClient = this.$extends(tenancyExtension);
    }

    get client() {
        return this._extendedClient;
    }

    async onModuleInit() {
        await this.$connect();
    }

    async onModuleDestroy() {
        await this.$disconnect();
    }
}
