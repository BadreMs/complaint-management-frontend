import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Complaint {
  id?: number;
  title: string;
  description: string;
  status?: string;
  priority?: string;
  mediaType: string;
  mediaTitle?: string;
  assignedToName?: string;
  createdByName?: string;
  createdAt?: string;
}

export interface ComplaintRequest {
  title: string;
  description: string;
  mediaType: string;
  mediaTitle?: string;
  createdById: number;
}

@Injectable({
  providedIn: 'root',
})
export class ComplaintService {
  private apiUrl = 'http://localhost:8080/api/complaints';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Complaint[]> {
    return this.http.get<Complaint[]>(this.apiUrl);
  }

  getById(id: number): Observable<Complaint> {
    return this.http.get<Complaint>(`${this.apiUrl}/${id}`);
  }

  create(complaint: ComplaintRequest): Observable<Complaint> {
    return this.http.post<Complaint>(this.apiUrl, complaint);
  }

  updateStatus(id: number, status: string): Observable<Complaint> {
    return this.http.patch<Complaint>(`${this.apiUrl}/${id}/status?status=${status}`, {});
  }
}
