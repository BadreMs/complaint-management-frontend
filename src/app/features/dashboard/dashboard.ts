import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { ComplaintService, Complaint } from '../../core/services/complaint';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class DashboardComponent implements OnInit {
  complaints: Complaint[] = [];
  pending = 0;
  inProgress = 0;
  resolved = 0;
  rejected = 0;

  constructor(private complaintService: ComplaintService) {}

  ngOnInit() {
    this.complaintService.getAll().subscribe((data) => {
      this.complaints = data;
      this.pending = data.filter((c) => c.status === 'PENDING').length;
      this.inProgress = data.filter((c) => c.status === 'IN_PROGRESS').length;
      this.resolved = data.filter((c) => c.status === 'RESOLVED').length;
      this.rejected = data.filter((c) => c.status === 'REJECTED').length;
    });
  }
}
