import { Prisma } from '@prisma/client';
import { TenancyContext } from '../common/context/tenancy-context';

export const tenancyExtension = Prisma.defineExtension({
    query: {
        $allModels: {
            async $allOperations({ model, operation, args, query }) {
                const churchId = TenancyContext.getChurchId();

                // If no churchId in context, we might be in a public operation (like login)
                // or a background task. For now, we only enforce if context is present.
                if (!churchId) {
                    return query(args);
                }

                // Models that have church_id
                const modelsWithTenancy = [
                    'User',
                    'Member',
                    'Event',
                    'Attendance',
                    'Donation',
                    'AuditLog',
                ];

                const anyArgs = args as any;

                if (modelsWithTenancy.includes(model)) {
                    // Injection for read operations
                    if (
                        [
                            'findFirst',
                            'findFirstOrThrow',
                            'findMany',
                            'aggregate',
                            'count',
                            'groupBy',
                        ].includes(operation)
                    ) {
                        anyArgs.where = { ...anyArgs.where, church_id: churchId };
                    }

                    // Injection for findUnique/findUniqueOrThrow
                    if (['findUnique', 'findUniqueOrThrow'].includes(operation)) {
                        anyArgs.where = { ...anyArgs.where, church_id: churchId };
                    }

                    // Injection for create
                    if (operation === 'create') {
                        anyArgs.data = { ...anyArgs.data, church_id: churchId };
                    }

                    // Injection for createMany
                    if (operation === 'createMany') {
                        if (Array.isArray(anyArgs.data)) {
                            anyArgs.data = anyArgs.data.map((item: any) => ({
                                ...item,
                                church_id: churchId,
                            }));
                        } else {
                            anyArgs.data = { ...anyArgs.data, church_id: churchId };
                        }
                    }

                    // Injection for update/delete
                    if (
                        ['update', 'updateMany', 'upsert', 'delete', 'deleteMany'].includes(
                            operation,
                        )
                    ) {
                        // IMMUTABILITY CHECK: Prevent tampering with AuditLog
                        if (model === 'AuditLog') {
                            throw new Error('Audit logs are immutable and cannot be updated or deleted');
                        }
                        anyArgs.where = { ...anyArgs.where, church_id: churchId };
                    }
                }

                return query(anyArgs);
            },
        },
    },
});
