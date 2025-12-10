import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { DefaultTemplate } from "../../templates/default-template/default-template";
import { Header } from "../../components/header/header";


@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, DefaultTemplate],
  templateUrl: './register.html',
  styleUrls: ['./register.scss'],
})
export class Register {
  successMessage = '';
  registerForm!: ReturnType<FormBuilder['group']>;

  constructor(private fb: FormBuilder) {
    this.registerForm = this.fb.group({
      firstname: ['', Validators.required],
      lastname: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/\d/)
      ]],
      confirmPassword: ['', Validators.required]
    }, { validators: Register.passwordMatchValidator });
  }


  static passwordMatchValidator(form: any) {
    const password = form.get('password')?.value;
    const confirmPassword = form.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { mismatch: true };
  }

  onSubmit() {
    if (this.registerForm.valid) {
      this.successMessage = 'Inscription réussie 🎉';
    } else {
      this.successMessage = '';
      this.registerForm.markAllAsTouched();
    }
  }
}
