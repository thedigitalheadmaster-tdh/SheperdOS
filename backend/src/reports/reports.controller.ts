import { Controller, Get } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('reports')
export class ReportsController {
    constructor(private readonly reportsService: ReportsService) { }

    @Get('dashboard')
    @Roles('Admin', 'Pastor', 'Treasurer')
    getDashboardData() {
        return this.reportsService.getDashboardData();
    }
}
