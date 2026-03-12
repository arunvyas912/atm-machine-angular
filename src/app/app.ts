import { Component } from '@angular/core';
import { AtmDashboard } from './atm-dashboard/atm-dashboard';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AtmDashboard],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
}