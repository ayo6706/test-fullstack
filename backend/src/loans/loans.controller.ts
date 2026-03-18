import {
  Controller,
  Get,
  Delete,
  Param,
  Query,
  UseGuards,
  Req,
} from '@nestjs/common';
import { LoansService } from './loans.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@Controller()
@UseGuards(JwtAuthGuard, RolesGuard)
export class LoansController {
  constructor(private readonly loansService: LoansService) {}

  @Get('loans')
  getAllLoans(@Req() req: any, @Query('status') status?: string) {
    const user = req.user;
    return this.loansService.getAllLoans(user.role, status);
  }

  @Get('loans/expired')
  getExpiredLoans(@Req() req: any) {
    const user = req.user;
    return this.loansService.getExpiredLoans(user.role);
  }

  @Get('loans/:userEmail/get')
  getLoansByUserEmail(
    @Param('userEmail') userEmail: string,
    @Req() req: any,
  ) {
    const user = req.user;
    return this.loansService.getLoansByUserEmail(userEmail, user.role);
  }

  @Delete('loan/:loanId/delete')
  @Roles('superAdmin')
  deleteLoan(@Param('loanId') loanId: string, @Req() req: any) {
    const user = req.user;
    return this.loansService.deleteLoan(loanId, user.role);
  }
}
