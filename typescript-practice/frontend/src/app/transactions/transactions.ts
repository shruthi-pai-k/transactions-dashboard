import { Component } from '@angular/core';
import { Transaction } from '../models/transaction';

// inside the class:

@Component({
  imports: [],
  selector: 'app-transactions',
  styleUrl: './transactions.css',
  templateUrl: './transactions.html',
})
export class Transactions {
  transactions: Transaction[] = [
    { id: 1, date: '2026-11-20', amount: 450, category: 'Food', description: 'Groceries' },
    { id: 2, date: '2026-11-21', amount: 120, category: 'Travel', description: 'SL card top-up' },
    { id: 3, date: '2026-11-22', amount: 900, category: 'Bills', description: 'Electricity' },
    { id: 4, date: '2026-11-23', amount: 60, category: 'Food', description: 'Coffee and lunch' },
  ];
}
