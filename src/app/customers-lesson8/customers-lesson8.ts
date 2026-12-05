import { Component, input } from '@angular/core';

@Component({
  selector: 'app-customers-lesson8',
  styleUrl: './customers-lesson8.css',
  templateUrl: './customers-lesson8.html',
})
export class CustomersLesson8 {
  permissionGranted = input(false);

  customersList = [
    { id: 1, name: 'John Doe', email: 'john.doe@example.com', phone: '123-456-7890' },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', phone: '098-765-4321' },
    { id: 3, name: 'Bob Johnson', email: 'bob.johnson@example.com', phone: '555-123-4567' },
    { id: 4, name: 'Alice Williams', email: 'alice.williams@example.com', phone: '555-987-6543' },
    { id: 5, name: 'Michael Brown', email: 'michael.brown@example.com', phone: '555-555-5555' }
  ];
}
