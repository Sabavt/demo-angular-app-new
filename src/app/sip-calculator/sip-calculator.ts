import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-sip-calculator',
  styleUrl: './sip-calculator.css',
  templateUrl: './sip-calculator.html',
})
export class SipCalculator {
  monthlyInvestment: number = 0;
  investmentPeriod: number = 0;
  expectedReturnRate: number = 0;
  totalInvestment: number = this.monthlyInvestment * this.investmentPeriod * 12; 
  maturityValue: number = 0;
  estimatedReturns: number = this.maturityValue - this.totalInvestment;


  calculateMaturityValue(): number {
    const monthlyRate = this.expectedReturnRate / 100 / 12;
    const totalMonths = this.investmentPeriod * 12;

    this.maturityValue = this.monthlyInvestment * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) * (1 + monthlyRate);
    this.estimatedReturns = this.maturityValue - this.totalInvestment;
    return this.maturityValue; 
  }

  calculateReturns(): number { 
    const monthlyRate = this.expectedReturnRate / 100 / 12;
    const totalMonths = this.investmentPeriod * 12;

    this.maturityValue = this.monthlyInvestment * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) * (1 + monthlyRate);
    this.estimatedReturns = this.maturityValue - this.totalInvestment;
    return this.estimatedReturns; 
  }

  incrementAmount(amount: number): number{
    this.monthlyInvestment += Math.max(0, amount);
    return this.monthlyInvestment;
  }

  updateMonthlyInvestment(amount: Event): void {
    const inputElement = amount.target as HTMLInputElement;
    this.monthlyInvestment = parseFloat(inputElement.value) || 0;
    this.calculateMaturityValue();
  }
} 