import { Injectable, OnModuleInit } from '@nestjs/common';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import { Staff, Loan } from '../common/interfaces/index.js';

@Injectable()
export class DataService implements OnModuleInit {
  private staffs: Staff[] = [];
  private loans: Loan[] = [];

  private readonly dataPath = path.resolve(__dirname, '../../../test-data/data');

  async onModuleInit() {
    await this.loadData();
  }

  async loadData() {
    try {
      const staffsContent = await fs.readFile(path.join(this.dataPath, 'staffs.json'), 'utf-8');
      this.staffs = JSON.parse(staffsContent);

      const loansContent = await fs.readFile(path.join(this.dataPath, 'loans.json'), 'utf-8');
      this.loans = JSON.parse(loansContent);
      console.log(`Loaded ${this.staffs.length} staffs and ${this.loans.length} loans`);
    } catch (e) {
      console.error('Error loading JSON data', e);
    }
  }

  getStaffs(): Staff[] {
    return this.staffs;
  }

  getStaffByEmail(email: string): Staff | undefined {
    return this.staffs.find((s: Staff) => s.email === email);
  }

  getLoans(): Loan[] {
    return [...this.loans];
  }

  getLoansByStatus(status: string): Loan[] {
    return this.loans.filter((l: Loan) => l.status === status);
  }

  getLoansByUserEmail(email: string): Loan[] {
    return this.loans.filter((l: Loan) => l.applicant.email === email);
  }

  getExpiredLoans(): Loan[] {
    const now = new Date().getTime();
    return this.loans.filter((l: Loan) => new Date(l.maturityDate).getTime() < now);
  }

  deleteLoan(id: string): boolean {
    const initialLength = this.loans.length;
    this.loans = this.loans.filter((l: Loan) => l.id !== id);
    return this.loans.length < initialLength;
  }
}
