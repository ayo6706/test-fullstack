import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { DataService } from '../data/data.service.js';

@Injectable()
export class LoansService {
  constructor(private readonly dataService: DataService) {}

  getAllLoans(userRole: string, status?: string) {
    let loans = status
      ? this.dataService.getLoansByStatus(status)
      : this.dataService.getLoans();

    // Strip totalLoan for non-admin/superAdmin users
    if (userRole === 'staff') {
      loans = loans.map((loan: any) => ({
        ...loan,
        applicant: {
          ...loan.applicant,
          totalLoan: undefined,
        },
      }));
    }

    return { loans };
  }

  getLoansByUserEmail(email: string, userRole: string) {
    let loans = this.dataService.getLoansByUserEmail(email);

    if (userRole === 'staff') {
      loans = loans.map((loan: any) => ({
        ...loan,
        applicant: {
          ...loan.applicant,
          totalLoan: undefined,
        },
      }));
    }

    return { loans };
  }

  getExpiredLoans(userRole: string) {
    let loans = this.dataService.getExpiredLoans();

    if (userRole === 'staff') {
      loans = loans.map((loan: any) => ({
        ...loan,
        applicant: {
          ...loan.applicant,
          totalLoan: undefined,
        },
      }));
    }

    return { loans };
  }

  deleteLoan(loanId: string, userRole: string) {
    if (userRole !== 'superAdmin') {
      throw new ForbiddenException('Only super admin can delete loans');
    }

    const deleted = this.dataService.deleteLoan(loanId);
    if (!deleted) {
      throw new NotFoundException(`Loan with ID ${loanId} not found`);
    }

    return { message: `Loan ${loanId} deleted successfully` };
  }
}
