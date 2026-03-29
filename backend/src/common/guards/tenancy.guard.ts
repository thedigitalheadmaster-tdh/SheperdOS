import {
    Injectable,
    CanActivate,
    ExecutionContext,
    UnauthorizedException,
} from '@nestjs/common';
import { TenancyContext } from '../context/tenancy-context';

@Injectable()
export class TenancyGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest();

        // Skip validation for public routes (handled by middleware but double check here)
        const url = request.url;
        if (
            url.includes('/auth/login') ||
            url.includes('/auth/register') ||
            url === '/' ||
            url.includes('/health')
        ) {
            return true;
        }

        const churchId = TenancyContext.getChurchId();

        if (!churchId) {
            throw new UnauthorizedException('Church context is mandatory for this request');
        }

        return true;
    }
}
