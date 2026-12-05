import { Routes } from '@angular/router';
//import { Marks } from './marks/marks';
import { ParentLesson4 } from './parent-lesson4/parent-lesson4'; // Added import for ParentLesson4 component - to run it in the browser.
import { Lesson6 } from './lesson6/lesson6';
// מייבא את טופס בקשת הסיוע כדי לשייך אותו לנתיב שלו.
import { RequestDistanceLesson7 } from './request-distance-lesson7/request-distance-lesson7';
// םמייבא את קומפוננטות שיעור 8 כדי לשייך אותם לנתיב שלה.
import { IncomesLesson8 } from './incomes-lesson8/incomes-lesson8';
import { CustomersLesson8 } from './customers-lesson8/customers-lesson8';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'parent-lesson4' },
  //{ path: 'marks', component: Marks },
  { path: 'parent-lesson4', component: ParentLesson4 }, // Added route for ParentLesson4 component - to run it in the browser.
  { path: 'Lesson6', component: Lesson6},
  // מציג את טופס בקשת הסיוע כאשר הנתיב הזה נפתח.
  { path: 'request-distance-lesson7', component: RequestDistanceLesson7 },
  // lesson 8
  { path: 'incomes-lesson8', component: IncomesLesson8 },
  { path: 'customers-lesson8', component: CustomersLesson8 }
];
