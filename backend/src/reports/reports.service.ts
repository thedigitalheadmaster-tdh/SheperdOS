import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { TenancyContext } from '../common/context/tenancy-context';

@Injectable()
export class ReportsService {
    constructor(private prisma: PrismaService) { }

    async getDashboardData() {
        const now = new Date();
        const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
        const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);
        const churchId = TenancyContext.getChurchId();

        const [activeMembers, monthlyGiving, monthlyAttendance, recentActivity] = await Promise.all([
            // 1. Total Active Members (Filtered by membership_status and is_deleted)
            this.prisma.client.member.count({
                where: {
                    church_id: churchId,
                    membership_status: 'Active',
                    is_deleted: false,
                },
            }),

            // 2. Monthly Giving (Current month total)
            this.prisma.client.donation.aggregate({
                where: {
                    church_id: churchId,
                    donation_date: {
                        gte: monthStart,
                        lte: monthEnd,
                    },
                    is_deleted: false,
                },
                _sum: {
                    amount: true,
                },
            }),

            // 3. Monthly Attendance (Check-ins for the current month)
            this.prisma.client.attendance.count({
                where: {
                    church_id: churchId,
                    check_in_time: {
                        gte: monthStart,
                        lte: monthEnd,
                    },
                },
            }),

            // 4. Recent Activity (Last 5 actions)
            this.prisma.client.auditLog.findMany({
                where: { church_id: churchId },
                take: 5,
                orderBy: {
                    timestamp: 'desc',
                },
                include: {
                    user: {
                        select: {
                            name: true,
                        },
                    },
                },
            }),
        ]);

        return {
            metrics: {
                totalActiveMembers: activeMembers,
                currentMonthDonations: monthlyGiving._sum.amount ? Number(monthlyGiving._sum.amount) : 0,
                currentMonthAttendance: monthlyAttendance,
            },
            recentActivity: recentActivity.map((log) => ({
                id: log.id,
                action: log.action,
                entityType: log.entity_type,
                entityId: log.entity_id,
                userName: log.user?.name || 'System',
                timestamp: log.timestamp,
                details: log.details,
            })),
        };
    }
}
