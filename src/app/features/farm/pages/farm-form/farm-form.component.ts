import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-farm-form',
  templateUrl: './farm-form.component.html',
  styleUrls: ['./farm-form.component.scss']
})
export class FarmFormComponent {
  farmForm: FormGroup;
  soilTypes = ['Loamy', 'Clay', 'Sandy', 'Silt', 'Peaty'];
  waterSources = ['Canal', 'Borewell', 'River', 'Pond', 'Rainwater'];

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    this.farmForm = this.fb.group({
      name: ['', Validators.required],
      location: ['', Validators.required],
      area: ['', [Validators.required, Validators.min(1)]],
      soilType: ['', Validators.required],
      waterSource: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.farmForm.valid) {
      this.router.navigate(['/farms']);
    }
  }

  onCancel(): void {
    this.router.navigate(['/farms']);
  }
}
