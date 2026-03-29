import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEventDto } from './dto/create-event.dto';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { TenancyContext } from '../common/context/tenancy-context';

@Injectable()
export class EventsService {
    constructor(private prisma: PrismaService) { }

    async create(createEventDto: CreateEventDto) {
        const churchId = TenancyContext.getChurchId();
        return this.prisma.client.event.create({
            data: {
                ...createEventDto,
                church_id: churchId,
                event_date: new Date(createEventDto.event_date),
            },
        });
    }

    async findAll() {
        const churchId = TenancyContext.getChurchId();
        return this.prisma.client.event.findMany({
            where: { church_id: churchId },
            orderBy: { event_date: 'desc' },
        });
    }

    async recordAttendance(createAttendanceDto: CreateAttendanceDto) {
        const churchId = TenancyContext.getChurchId();

        // Check if event exists and belongs to the church
        const event = await this.prisma.client.event.findFirst({
            where: { id: createAttendanceDto.event_id, church_id: churchId },
        });

        if (!event) {
            throw new NotFoundException(`Event with ID ${createAttendanceDto.event_id} not found`);
        }

        // Check if member exists and belongs to the church
        const member = await this.prisma.client.member.findFirst({
            where: { id: createAttendanceDto.member_id, church_id: churchId, is_deleted: false },
        });

        if (!member) {
            throw new NotFoundException(`Member with ID ${createAttendanceDto.member_id} not found`);
        }

        try {
            return await this.prisma.client.attendance.create({
                data: {
                    ...createAttendanceDto,
                    church_id: churchId,
                },
            });
        } catch (error) {
            // Prisma error code for unique constraint violation
            if (error.code === 'P2002') {
                throw new ConflictException('Attendance record already exists for this member at this event');
            }
            throw error;
        }
    }

    async getAttendanceByEvent(eventId: string) {
        const churchId = TenancyContext.getChurchId();
        const event = await this.prisma.client.event.findFirst({
            where: { id: eventId, church_id: churchId },
        });

        if (!event) {
            throw new NotFoundException(`Event with ID ${eventId} not found`);
        }

        return this.prisma.client.attendance.findMany({
            where: { event_id: eventId, church_id: churchId },
            include: {
                member: {
                    select: {
                        id: true,
                        first_name: true,
                        last_name: true,
                        email: true,
                    },
                },
            },
        });
    }
}
