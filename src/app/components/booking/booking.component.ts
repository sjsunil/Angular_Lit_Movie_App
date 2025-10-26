import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <div class="container">
      <h2>Book Your Tickets</h2>

      <seat-selector rows="5" cols="12"></seat-selector>
    </div>
  `,
  styles: [],
})
export class BookingComponent {}
