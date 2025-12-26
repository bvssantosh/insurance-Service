import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BookingRestApiService } from '../shared/bookingRest-api.service';
import { booking } from '../shared/booking';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './booking.html',
  styleUrl: './booking.css',
})
export class Booking {
  bookingData: booking = {
    id: 0,
    name: '',
    city: '',
    phone: '',
    email: '',
    age: 0,
    planId: 0,
    planName: '',
    validity: 0,
    paymentMode: '',
    cardNumber: '',
    premiumAmt: 0,
    paymentFreq: '',
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private bookingService: BookingRestApiService
  ) {}

  ngOnInit(): void {
    const params = this.route.snapshot.queryParamMap;

    this.bookingData.planId = Number(params.get('planId'));
    this.bookingData.planName = params.get('planName') || '';
    this.bookingData.validity = Number(params.get('validity'));
    this.bookingData.age = Number(params.get('age'));
    const basePremium = Number(params.get('premiumAmt'));

    if (this.bookingData.age > 50) {
      this.bookingData.premiumAmt = basePremium * 1.4;
    } else if (this.bookingData.age >= 30) {
      this.bookingData.premiumAmt = basePremium * 1.2;
    } else {
      this.bookingData.premiumAmt = basePremium;
    }

    this.bookingService.getAllBookings().subscribe((bookings) => {
      const maxId = bookings.reduce((max, b) => Math.max(max, Number(b.id)), 0);
      this.bookingData.id = maxId + 1;
    });
  }

  submitBooking(form: any): void {
    if (form.invalid) {
      alert('Please fill all required fields');
      return;
    }

    this.bookingService.createBooking(this.bookingData).subscribe(() => {
      alert('Booking submitted successfully!');
      this.router.navigate(['/confirmationpage'], {
        state: { booking: this.bookingData },
      });
    });
  }
}
