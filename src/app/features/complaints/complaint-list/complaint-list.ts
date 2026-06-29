import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { ComplaintService, Complaint } from '../../../core/services/complaint';

@Component({
  selector: 'app-complaint-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatChipsModule,
    MatIconModule,
    RouterLink,
  ],
  templateUrl: './complaint-list.html',
  styleUrl: './complaint-list.scss',
})
export class ComplaintListComponent implements OnInit {
  complaints: Complaint[] = [];
  displayedColumns = ['id', 'title', 'mediaType', 'priority', 'status', 'assignedTo', 'actions'];

  constructor(private complaintService: ComplaintService) {}

  ngOnInit() {
    this.complaintService.getAll().subscribe((data) => {
      this.complaints = data;
    });
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'PENDING':
        return 'warn';
      case 'IN_PROGRESS':
        return 'primary';
      case 'RESOLVED':
        return 'accent';
      default:
        return '';
    }
  }

  updateStatus(id: number, status: string) {
    this.complaintService.updateStatus(id, status).subscribe(() => {
      this.ngOnInit();
    });
  }
}
