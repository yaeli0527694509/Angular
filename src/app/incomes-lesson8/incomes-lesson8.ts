import { Component } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';

@Component({
  imports: [DatePipe, DecimalPipe],
  selector: 'app-incomes-lesson8',
  styleUrl: './incomes-lesson8.css',
  templateUrl: './incomes-lesson8.html',
})

export class IncomesLesson8 {
  incomesList = [
    { id: 1, source: 'Salary', amount: 5000, date: '2024-01-15' },
    { id: 2, source: 'Freelance', amount: 1200, date: '2024-01-20' },
    { id: 3, source: 'Investments', amount: 800, date: '2024-01-25' },
    { id: 4, source: 'Rental Income', amount: 1500, date: '2024-02-01' },
    { id: 5, source: 'Dividends', amount: 300, date: '2024-02-05' },
    { id: 6, source: 'Gift', amount: 200, date: '2024-02-10' },
    { id: 7, source: 'Bonus', amount: 1000, date: '2024-02-15' },
    { id: 8, source: 'Side Business', amount: 600, date: '2024-02-20' },
    { id: 9, source: 'Royalties', amount: 400, date: '2024-02-25' },
    { id: 10, source: 'Other', amount: 150, date: '2024-03-01' }
  ];
}
