import { Controller, Get, Post, Body, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { DonationsService } from './donations.service';
import { CreateDonationDto } from './dto/create-donation.dto';
import { DonationsQueryDto } from './dto/donations-query.dto';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('donations')
export class DonationsController {
    constructor(private readonly donationsService: DonationsService) { }

    @Post()
    @Roles('Admin', 'Treasurer', 'Secretary')
    create(@Body() createDonationDto: CreateDonationDto) {
        return this.donationsService.create(createDonationDto);
    }

    @Get()
    findAll(@Query() query: DonationsQueryDto) {
        return this.donationsService.findAll(query);
    }

    @Get('reports/monthly')
    getMonthlyAggregates() {
        return this.donationsService.getMonthlyAggregates();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.donationsService.findOne(id);
    }

    @Delete(':id')
    @Roles('Admin', 'Treasurer')
    remove(@Param('id') id: string) {
        return this.donationsService.remove(id);
    }
}
