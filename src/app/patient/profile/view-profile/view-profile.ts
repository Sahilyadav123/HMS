import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-view-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './view-profile.html',
  styleUrls: ['./view-profile.css']
})
export class ViewProfile {

  patient = {
    name: '',
    email: '',
    phone: ''
  };

  constructor(private router: Router) {
    // First time → dummy data
    this.patient.name = localStorage.getItem('name') || 'Sahil Yadav';
    this.patient.email = localStorage.getItem('email') || 'sahil@gmail.com';
    this.patient.phone = localStorage.getItem('phone') || '9876543210';
  }

  editProfile() {
    this.router.navigate(['/patient/profile/edit']);
  }
}