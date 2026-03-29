import { IsString, IsNotEmpty, IsEnum, IsUUID } from 'class-validator';

export enum AttendanceStatus {
    PRESENT = 'Present',
    ABSENT = 'Absent',
    EXCUSED = 'Excused',
}

export class CreateAttendanceDto {
    @IsUUID()
    @IsNotEmpty()
    event_id: string;

    @IsUUID()
    @IsNotEmpty()
    member_id: string;

    @IsEnum(AttendanceStatus)
    @IsNotEmpty()
    status: string;
}
