import {
    Injectable,
    NestMiddleware,
    UnauthorizedException,
} from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { JwtService } from '@nestjs/jwt';
import { TenancyContext } from '../context/tenancy-context';

@Injectable()
export class ChurchContextMiddleware implements NestMiddleware {
    constructor(private readonly jwtService: JwtService) { }

    async use(req: Request, res: Response, next: NextFunction) {
        // Skip validation for public routes
        if (
            req.originalUrl.includes('/auth/login') ||
            req.originalUrl.includes('/auth/register') ||
            req.originalUrl === '/' ||
            req.originalUrl.includes('/health')
        ) {
            return next();
        }

        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new UnauthorizedException('Missing or invalid authorization header');
        }

        const token = authHeader.split(' ')[1];
        try {
            const payload = await this.jwtService.verifyAsync(token);
            if (!payload || !payload.churchId) {
                throw new UnauthorizedException('Token missing church context');
            }

            const churchId = payload.churchId;
            const userId = payload.sub;

            // Run the next steps in the tenancy context
            TenancyContext.run({ churchId, userId }, () => {
                // Also attach to request for convenience in controllers
                (req as any).churchId = churchId;
                (req as any).userId = userId;
                next();
            });
        } catch (error) {
            throw new UnauthorizedException('Invalid token');
        }
    }
}
