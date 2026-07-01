import { Component, inject, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MasterService } from '../service/master.service';


@Component({
  selector: 'app-new-enquiry',
  standalone: true,
  imports: [FormsModule, NgFor],
  templateUrl: './new-enquiry.component.html',
  styleUrls: ['./new-enquiry.component.scss']
})
export class NewEnquiryComponent implements OnInit {
newEnquiryObj: any = {
  customerName: "",
  mobileNo: "",
  email: "",
  city: "",
  serviceId: 0,
  enquiryDate: new Date().toISOString().slice(0, 10),
  status: "",
  message: ""
};


  masterSrv = inject(MasterService);
  servicesList: any[] = [
    { serviceId: 1, serviceName: 'WaterPark' },
    { serviceId: 2, serviceName: 'Race Carting' },
    { serviceId: 3, serviceName: 'Adventure Park' },
    { serviceId: 4, serviceName: 'Zoo' }
  ];

  ngOnInit(): void {
    this.getServices();
  }

  getServices() {
    this.masterSrv.getAllServices().subscribe({
      next: (res: any) => {
        this.servicesList = res;
      },
      error: (err: any) => {
        console.error('Error fetching services', err);
      }
    });
  }

  // onSaveEnquiry() {
  //   this.masterSrv.createNewService(this.newEnquiryObj).subscribe({
  //     next: (res: any) => {
  //       alert('Enquiry submitted successfully');  
  //     },
  //     error: (err: any) => {
  //       console.error('Error submitting enquiry', err);
  //     }
  //   });
  // }


 onSaveEnquiry() {
  this.masterSrv.createNewEnquiry(this.newEnquiryObj).subscribe({
    next: (res: any) => {
      alert('Enquiry submitted successfully');  
    },
    error: (err: any) => {
      console.error('Error submitting enquiry', err);
    }
  });
}


}
