import {
    Controller,
    Get,
    Post,
    Body,
    Put,
    Param,
    Delete,
    Query,
    UsePipes,
    ValidationPipe,
} from '@nestjs/common';
import { MembersService } from './members.service';
import { CreateMemberDto } from './dto/create-member.dto';
import { UpdateMemberDto } from './dto/update-member.dto';
import { MembersQueryDto } from './dto/members-query.dto';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('members')
export class MembersController {
    constructor(private readonly membersService: MembersService) { }

    @Post()
    @UsePipes(new ValidationPipe({ transform: true }))
    create(@Body() createMemberDto: CreateMemberDto) {
        return this.membersService.create(createMemberDto);
    }

    @Get()
    findAll(@Query() query: MembersQueryDto) {
        return this.membersService.findAll(query);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.membersService.findOne(id);
    }

    @Put(':id')
    @UsePipes(new ValidationPipe({ transform: true }))
    update(@Param('id') id: string, @Body() updateMemberDto: UpdateMemberDto) {
        return this.membersService.update(id, updateMemberDto);
    }

    @Delete(':id')
    @Roles('Admin', 'Pastor')
    remove(@Param('id') id: string) {
        return this.membersService.remove(id);
    }
}
