import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MasterService } from '../service/master.service';

@Component({
  selector: 'app-enquiry',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './enquiry.component.html',
  styleUrls: ['./enquiry.component.scss']
})
export class EnquiryComponent implements OnInit {
  enquiries: any[] = [];
  errorMessage = '';
  masterSrv = inject(MasterService);

  get openCount(): number {
    return this.enquiries.filter((e: any) => (e?.status || '').toString() === 'Open').length;
  }

  get inProgressCount(): number {
    return this.enquiries.filter((e: any) => (e?.status || '').toString() === 'In progress').length;
  }

  get closedCount(): number {
    return this.enquiries.filter((e: any) => (e?.status || '').toString() === 'Closed').length;
  }

  ngOnInit(): void {
    this.loadEnquiries();
  }

  loadEnquiries() {
    this.masterSrv.getAllEnquiries().subscribe({
      next: (res: any) => {
        this.enquiries = res;
      },
      error: (err: any) => {
        console.error('Error loading enquiries', err);
        this.errorMessage = 'Unable to load enquiries at this time.';
      }
    });
  }
}
