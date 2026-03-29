import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMemberDto } from './dto/create-member.dto';
import { UpdateMemberDto } from './dto/update-member.dto';
import { MembersQueryDto } from './dto/members-query.dto';
import { TenancyContext } from '../common/context/tenancy-context';

@Injectable()
export class MembersService {
    constructor(private prisma: PrismaService) { }

    async create(createMemberDto: CreateMemberDto) {
        const churchId = TenancyContext.getChurchId();
        return this.prisma.client.member.create({
            data: {
                ...createMemberDto,
                church_id: churchId,
                date_of_birth: createMemberDto.date_of_birth ? new Date(createMemberDto.date_of_birth) : null,
            },
        });
    }

    async findAll(query: MembersQueryDto) {
        const { search, page = 1, limit = 10 } = query;
        const skip = (page - 1) * limit;
        const churchId = TenancyContext.getChurchId();

        const where: any = {
            church_id: churchId,
            is_deleted: false,
        };

        if (search) {
            where.OR = [
                { first_name: { contains: search, mode: 'insensitive' } },
                { last_name: { contains: search, mode: 'insensitive' } },
                { email: { contains: search, mode: 'insensitive' } },
            ];
        }

        const [items, total] = await Promise.all([
            this.prisma.client.member.findMany({
                where,
                skip,
                take: limit,
                orderBy: { created_at: 'desc' },
            }),
            this.prisma.client.member.count({ where }),
        ]);

        return {
            items,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    async findOne(id: string) {
        const churchId = TenancyContext.getChurchId();
        const member = await this.prisma.client.member.findFirst({
            where: { id, church_id: churchId, is_deleted: false },
        });

        if (!member) {
            throw new NotFoundException(`Member with ID ${id} not found`);
        }

        return member;
    }

    async update(id: string, updateMemberDto: UpdateMemberDto) {
        const churchId = TenancyContext.getChurchId();
        await this.findOne(id);

        return this.prisma.client.member.update({
            where: { id, church_id: churchId },
            data: {
                ...updateMemberDto,
                date_of_birth: updateMemberDto.date_of_birth ? new Date(updateMemberDto.date_of_birth) : undefined,
            },
        });
    }

    async remove(id: string) {
        const member = await this.findOne(id);
        const churchId = TenancyContext.getChurchId();
        const userId = TenancyContext.getUserId();

        return this.prisma.$transaction(async (tx) => {
            // Soft delete
            const deletedMember = await (tx as any).member.update({
                where: { id, church_id: churchId },
                data: {
                    is_deleted: true,
                    deleted_at: new Date(),
                },
            });

            // Audit log
            await (tx as any).auditLog.create({
                data: {
                    church_id: churchId,
                    user_id: userId,
                    action: 'DELETE',
                    entity_type: 'Member',
                    entity_id: id,
                    details: {
                        first_name: member.first_name,
                        last_name: member.last_name,
                        email: member.email,
                    },
                },
            });

            return deletedMember;
        });
    }
}
