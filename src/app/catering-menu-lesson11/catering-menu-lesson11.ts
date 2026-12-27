import { Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatListModule } from '@angular/material/list';

@Component({
  imports: [MatButtonModule, MatMenuModule, MatListModule],
  selector: 'app-catering-menu-lesson11',
  templateUrl: './catering-menu-lesson11.html',
  styleUrl: './catering-menu-lesson11.css',
})
export class CateringMenuLesson11 {
  listOfSalads: string[] = ['סלט ירקות', 'סלט טונה', 'סלט חומוס'];
  listOfAppetizers: string[] = ['מרק ירקות', 'בלינצס', 'מרק עוף'];
  listOfMainCourses: string[] = ['סטייק', 'שניצל', 'שיפודים', 'דג'];
  listOfSides: string[] = ['אורז', 'תפוחי אדמה', 'ירקות קלויים'];
  listOfDesserts: string[] = ['עוגת שוקולד', 'גלידה', 'פאי תפוחים'];
}