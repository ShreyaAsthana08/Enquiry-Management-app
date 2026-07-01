import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MasterService {
  http = inject(HttpClient);
  private apiUrl = '/api';

  getAllServices() {
    return this.http.get(`${this.apiUrl}/ServiceMaster`);
  }

  getAllEnquiries() {
    return this.http.get(`${this.apiUrl}/Enquiry`);
  }

  createNewService(obj: any) {
    return this.http.post(`${this.apiUrl}/ServiceMaster`, obj);
  }

  updateService(id: number, obj: any) {
    return this.http.put(`${this.apiUrl}/ServiceMaster/${id}`, obj);
  }

  deleteService(id: number) {
    return this.http.delete(`${this.apiUrl}/ServiceMaster/${id}`);
  }

  createNewEnquiry(enquiry: any) {
    return this.http.post(`${this.apiUrl}/Enquiry`, enquiry);
  }

  constructor() { }
}
