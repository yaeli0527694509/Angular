import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-subscription',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  templateUrl: './subscription.html',
  styleUrl: './subscription.css'
})
export class SubscriptionComponent {
  constructor(private router: Router) {}

  onSubmit(event: SubmitEvent) {
    event.preventDefault();
    // בדיקת/שמירת נתוני הטופס
    this.router.navigate(['/finish'], { queryParams: { name } });
  } 
}