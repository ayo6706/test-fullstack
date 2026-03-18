import {
  Controller,
  Get,
  Delete,
  Param,
  Query,
  UseGuards,
  Req,
} from '@nestjs/common';
import type { Request } from 'express';
import { LoansService } from './loans.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import type { Staff, LoansResponse, MessageResponse } from '../common/interfaces/index.js';

interface RequestWithUser extends Request {
  user: Staff;
}

@Controller()
@UseGuards(JwtAuthGuard, RolesGuard)
export class LoansController {
  constructor(private readonly loansService: LoansService) {}

  @Get('loans')
  getAllLoans(@Req() req: RequestWithUser, @Query('status') status?: string): LoansResponse {
    const user = req.user;
    return this.loansService.getAllLoans(user.role, status);
  }

  @Get('loans/expired')
  getExpiredLoans(@Req() req: RequestWithUser): LoansResponse {
    const user = req.user;
    return this.loansService.getExpiredLoans(user.role);
  }

  @Get('loans/:userEmail/get')
  getLoansByUserEmail(
    @Param('userEmail') userEmail: string,
    @Req() req: RequestWithUser,
  ): LoansResponse {
    const user = req.user;
    return this.loansService.getLoansByUserEmail(userEmail, user.role);
  }

  @Delete('loan/:loanId/delete')
  @Roles('superAdmin')
  deleteLoan(@Param('loanId') loanId: string, @Req() req: RequestWithUser): MessageResponse {
    const user = req.user;
    return this.loansService.deleteLoan(loanId, user.role);
  }
}
