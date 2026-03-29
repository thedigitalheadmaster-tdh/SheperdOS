import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDonationDto } from './dto/create-donation.dto';
import { DonationsQueryDto } from './dto/donations-query.dto';
import { TenancyContext } from '../common/context/tenancy-context';

@Injectable()
export class DonationsService {
    constructor(private prisma: PrismaService) { }

    async create(createDonationDto: CreateDonationDto) {
        const userId = TenancyContext.getUserId();
        const churchId = TenancyContext.getChurchId();

        return this.prisma.client.donation.create({
            data: {
                amount: createDonationDto.amount,
                category: createDonationDto.category,
                donation_date: createDonationDto.donation_date ? new Date(createDonationDto.donation_date) : new Date(),
                payment_method: createDonationDto.payment_method,
                notes: createDonationDto.notes,
                church: { connect: { id: churchId } },
                member: createDonationDto.member_id
                    ? {
                        connect: {
                            id_church_id: {
                                id: createDonationDto.member_id,
                                church_id: churchId
                            }
                        }
                    }
                    : undefined,
                event: createDonationDto.event_id
                    ? {
                        connect: {
                            id_church_id: {
                                id: createDonationDto.event_id,
                                church_id: churchId
                            }
                        }
                    }
                    : undefined,
                recorder: userId ? { connect: { id: userId } } : undefined,
            },
            include: {
                member: {
                    select: { first_name: true, last_name: true }
                },
                event: {
                    select: { name: true }
                },
                recorder: {
                    select: { name: true }
                }
            }
        });
    }

    async findAll(query: DonationsQueryDto) {
        const { member_id, event_id, category, startDate, endDate, page = 1, limit = 10 } = query;
        const skip = (page - 1) * limit;
        const churchId = TenancyContext.getChurchId();

        const where: any = {
            church_id: churchId,
            is_deleted: false,
        };

        if (member_id) where.member_id = member_id;
        if (event_id) where.event_id = event_id;
        if (category) where.category = category;

        if (startDate || endDate) {
            where.donation_date = {};
            if (startDate) where.donation_date.gte = new Date(startDate);
            if (endDate) where.donation_date.lte = new Date(endDate);
        }

        const [items, total] = await Promise.all([
            this.prisma.client.donation.findMany({
                where,
                skip,
                take: limit,
                orderBy: { donation_date: 'desc' },
                include: {
                    member: { select: { first_name: true, last_name: true } },
                    event: { select: { name: true } },
                    recorder: { select: { name: true } }
                }
            }),
            this.prisma.client.donation.count({ where }),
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
        const donation = await this.prisma.client.donation.findFirst({
            where: { id, church_id: churchId, is_deleted: false },
            include: {
                member: { select: { first_name: true, last_name: true } },
                event: { select: { name: true } },
                recorder: { select: { name: true } }
            }
        });

        if (!donation) {
            throw new NotFoundException(`Donation with ID ${id} not found`);
        }

        return donation;
    }

    async remove(id: string) {
        const donation = await this.findOne(id);
        const churchId = TenancyContext.getChurchId();
        const userId = TenancyContext.getUserId();

        return this.prisma.$transaction(async (tx) => {
            // Soft delete
            const deletedDonation = await (tx as any).donation.update({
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
                    entity_type: 'Donation',
                    entity_id: id,
                    details: {
                        amount: donation.amount,
                        category: donation.category,
                        donation_date: donation.donation_date,
                    },
                },
            });

            return deletedDonation;
        });
    }

    async getMonthlyAggregates() {
        const churchId = TenancyContext.getChurchId();

        // Raw query for aggregation as Prisma's groupBy doesn't support complex date formatting easily
        // This query aggregates donations by month and year for the current church context
        return this.prisma.client.$queryRaw`
      SELECT 
        TO_CHAR(donation_date, 'YYYY-MM') as month,
        SUM(amount) as total_amount,
        COUNT(id) as donation_count
      FROM donations
      WHERE church_id = ${churchId}::uuid AND is_deleted = false
      GROUP BY TO_CHAR(donation_date, 'YYYY-MM')
      ORDER BY month DESC
      LIMIT 12
    `;
    }
}
