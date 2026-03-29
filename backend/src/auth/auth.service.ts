import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto, LoginDto } from './dto/auth.dto';
import * as bcrypt from 'bcrypt';
import { JwtPayload } from './interfaces/jwt-payload.interface';
import { EmailService } from '../email/email.service'; // Add this import

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService,
        private emailService: EmailService, // Inject EmailService
    ) { }

    async register(dto: RegisterDto) {
        return this.prisma.$transaction(async (tx) => {
            // Check if user with this email already exists within any church (optional, but good for UX)
            const existingUser = await tx.user.findFirst({
                where: { email: dto.email }
            });

            if (existingUser) {
                // If the user already exists, check if they are already in the specified church.
                // For simplicity, we'll just throw a conflict for any existing user with that email
                // to prevent multiple registrations with the same email.
                throw new ConflictException('A user with this email already exists.');
            }
            const church = await tx.church.create({
                data: {
                    name: dto.churchName,
                },
            });

            const hashedPassword = await bcrypt.hash(dto.password, 10);

            const user = await tx.user.create({
                data: {
                    name: dto.name,
                    email: dto.email,
                    password_hash: hashedPassword,
                    role: 'Admin', // Default role for registrant
                    church_id: church.id,
                },
            });

            );

            // Send registration confirmation email
            await this.emailService.sendRegistrationConfirmation(
                user.email,
                user.name,
                church.name,
                church.id,
            );

            return {
                message: 'Registration successful',
                church: { id: church.id, name: church.name },
                user: { id: user.id, email: user.email, role: user.role },
            };
        });
    }

    async login(dto: LoginDto) {
        const user = await this.prisma.user.findUnique({
            where: {
                church_id_email: {
                    church_id: dto.churchId,
                    email: dto.email,
                },
            },
        });

        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const isPasswordValid = await bcrypt.compare(dto.password, user.password_hash);

        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const payload: JwtPayload = {
            sub: user.id,
            email: user.email,
            churchId: user.church_id,
            role: user.role,
        };

        return {
            access_token: this.jwtService.sign(payload),
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                church_id: user.church_id,
            },
        };
    }

    async validateUser(payload: JwtPayload) {
        return { userId: payload.sub, email: payload.email, churchId: payload.churchId, role: payload.role };
    }
}
