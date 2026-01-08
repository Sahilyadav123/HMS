import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  AbstractControl
} from '@angular/forms';
import { AuthService } from '../../services/auth.serivce';

@Component({
  selector: 'app-patient-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './patient-register.html',
  styleUrls: ['./patient-register.css']
})
export class PatientRegister {

  registerForm: FormGroup;
  showSuccessToast = false;

  // Dummy existing data (for UNIQUE simulation)
  existingEmails = ['test@mail.com'];
  existingMobiles = ['9876543210'];
  existingUsernames = ['testuser'];

  constructor(private fb: FormBuilder,private auth:AuthService,private router:Router) {
    this.registerForm = this.fb.group(
      {
        name: [
          '',
          [
            Validators.required,
            Validators.minLength(3),
            Validators.pattern(/^[A-Za-z ]+$/)
          ]
        ],
        email: ['', [Validators.required, Validators.email]],
        countryCode: ['', Validators.required],
        mobile: [
          '',
          [
            Validators.required,
            Validators.pattern(/^[0-9]{8,10}$/)
          ]
        ],
        address: ['', [Validators.required, Validators.minLength(10)]],
        username: [
          '',
          [
            Validators.required,
            Validators.minLength(5),
            Validators.pattern(/^\S+$/)
          ]
        ],
        password: [
          '',
          [
            Validators.required,
            Validators.pattern(
              /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/
            )
          ]
        ],
        confirmPassword: ['', Validators.required]
      },
      { validators: this.passwordMatchValidator }
    );
  }

  passwordMatchValidator(form: AbstractControl) {
    return form.get('password')?.value ===
      form.get('confirmPassword')?.value
      ? null
      : { passwordMismatch: true };
  }

  isDuplicate(field: string, value: string): boolean {
    if (field === 'email') return this.existingEmails.includes(value);
    if (field === 'mobile') return this.existingMobiles.includes(value);
    if (field === 'username') return this.existingUsernames.includes(value);
    return false;
  }

  register() {
    if (this.registerForm.invalid) return;

    const { email, mobile, username } = this.registerForm.value;

    if (this.isDuplicate('email', email)) {
      this.registerForm.get('email')?.setErrors({ duplicate: true });
      return;
    }

    if (this.isDuplicate('mobile', mobile)) {
      this.registerForm.get('mobile')?.setErrors({ duplicate: true });
      return;
    }

    if (this.isDuplicate('username', username)) {
      this.registerForm.get('username')?.setErrors({ duplicate: true });
      return;
    }

    // ✔ Backend will encrypt password using BCrypt
    console.log('Registration Data:', this.registerForm.value);

    this.showSuccessToast = true;
    this.registerForm.reset();

    setTimeout(() => (this.showSuccessToast = false), 3000);

    this.auth.login('PATIENT');
    this.router.navigate(['/patient/home']);
    
  }

  reset() {
    this.registerForm.reset();
  }

  get f() {
    return this.registerForm.controls;
  }
}