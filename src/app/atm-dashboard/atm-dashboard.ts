import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-atm-dashboard',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './atm-dashboard.html',
  styleUrls: ['./atm-dashboard.css']
})
export class AtmDashboard {

  balance:number = 5000;
  amount:number = 0;
  mode:string = 'debit';

  transactions:{type:string, amount:number, date:string}[] = [];

  submitTransaction(){

    if(this.amount <= 0){
      alert("Enter valid amount");
      return;
    }

    const date = new Date().toLocaleString();

    if(this.mode === 'credit'){

      this.balance += this.amount;

      this.transactions.unshift({
        type:"Credit",
        amount:this.amount,
        date:date
      });

    }

    if(this.mode === 'debit'){

      if(this.amount > this.balance){
        alert("Insufficient Balance");
        return;
      }

      this.balance -= this.amount;

      this.transactions.unshift({
        type:"Debit",
        amount:this.amount,
        date:date
      });

    }

    this.amount = 0;

  }

}