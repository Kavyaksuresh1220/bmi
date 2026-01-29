import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-emi',
  imports: [FormsModule,CommonModule],
  templateUrl: './emi.html',
  styleUrl: './emi.css',
})
export class Emi {

height: number = 0;
  weight: number = 0;
  bmi: number = 0;
  result: string = '';

  calculateBMI() {
    const heightInMeters = this.height / 100;

    this.bmi = this.weight / (heightInMeters * heightInMeters);

    if (this.bmi < 18.5) {
      this.result = 'Underweight';
    } else if (this.bmi < 24.9) {
      this.result = 'Normal weight';
    } else if (this.bmi < 29.9) {
      this.result = 'Overweight';
    } else {
      this.result = 'Obese';
    }
  }
}

