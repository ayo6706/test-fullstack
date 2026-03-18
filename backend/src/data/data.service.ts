import { Injectable, OnModuleInit } from '@nestjs/common';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';

@Injectable()
export class DataService implements OnModuleInit {
  private staffs: any[] = [];
  private loans: any[] = [];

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

  getStaffs() {
    return this.staffs;
  }

  getStaffByEmail(email: string) {
    return this.staffs.find((s: any) => s.email === email);
  }

  getLoans() {
    return [...this.loans];
  }

  getLoansByStatus(status: string) {
    return this.loans.filter((l: any) => l.status === status);
  }

  getLoansByUserEmail(email: string) {
    return this.loans.filter((l: any) => l.applicant.email === email);
  }

  getExpiredLoans() {
    const now = new Date().getTime();
    return this.loans.filter((l: any) => new Date(l.maturityDate).getTime() < now);
  }

  deleteLoan(id: string) {
    const initialLength = this.loans.length;
    this.loans = this.loans.filter((l: any) => l.id !== id);
    return this.loans.length < initialLength;
  }
}
