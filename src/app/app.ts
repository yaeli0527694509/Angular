import { Component, signal } from '@angular/core';
//import { RequestDistanceLesson7 } from './request-distance-lesson7/request-distance-lesson7';
import { IncomesLesson8 } from './incomes-lesson8/incomes-lesson8';
import { CustomersLesson8 } from './customers-lesson8/customers-lesson8';
import { DirectiveLesson10 } from './directive-lesson10/directive-lesson10';
import { CateringMenuLesson11 } from './catering-menu-lesson11/catering-menu-lesson11';

@Component({
  imports: [CustomersLesson8, IncomesLesson8, DirectiveLesson10, CateringMenuLesson11],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})

export class App {

  // שיעור 8
  permissionGranted = signal<boolean | null>(null);

  getPermission(): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, 1000);
    });
  }

  async ManagerPermission(): Promise<void> {
    await this.getPermission();
    this.permissionGranted.set(true);
  }

  async secretaryPermission(): Promise<void> {
    await this.getPermission();
    this.permissionGranted.set(false);
  }
}