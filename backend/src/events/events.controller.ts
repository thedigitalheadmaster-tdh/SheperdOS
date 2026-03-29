import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { Roles } from '../common/decorators/roles.decorator';

@Controller()
export class EventsController {
    constructor(private readonly eventsService: EventsService) { }

    @Post('events')
    @Roles('Admin', 'Pastor', 'Secretary')
    create(@Body() createEventDto: CreateEventDto) {
        return this.eventsService.create(createEventDto);
    }

    @Get('events')
    findAll() {
        return this.eventsService.findAll();
    }

    @Post('attendance')
    @Roles('Admin', 'Pastor', 'Secretary')
    recordAttendance(@Body() createAttendanceDto: CreateAttendanceDto) {
        return this.eventsService.recordAttendance(createAttendanceDto);
    }

    @Get('attendance/event/:eventId')
    getAttendanceByEvent(@Param('eventId') eventId: string) {
        return this.eventsService.getAttendanceByEvent(eventId);
    }
}
