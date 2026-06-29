import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { ComplaintService, ComplaintRequest } from '../../../core/services/complaint';

@Component({
  selector: 'app-complaint-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
  ],
  templateUrl: './complaint-form.html',
  styleUrl: './complaint-form.scss',
})
export class ComplaintFormComponent {
  complaint: ComplaintRequest = {
    title: '',
    description: '',
    mediaType: '',
    mediaTitle: '',
    createdById: 1,
  };

  mediaTypes = ['TV', 'Radio', 'Streaming', 'Presse', 'Internet'];

  constructor(
    private complaintService: ComplaintService,
    private router: Router,
  ) {}

  submit() {
    this.complaintService.create(this.complaint).subscribe(() => {
      this.router.navigate(['/complaints']);
    });
  }
}
