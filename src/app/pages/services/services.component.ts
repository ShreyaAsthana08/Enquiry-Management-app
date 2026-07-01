import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MasterService } from '../service/master.service';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent implements OnInit {
  services: any[] = [];
  serviceObj: any = {
    serviceId: null,
    serviceName: '',
    description: '',
    rate: null,
    isActive: true
  };
  editMode = false;
  masterSrv = inject(MasterService);

  ngOnInit(): void {
    this.loadServices();
  }

  loadServices() {
    this.masterSrv.getAllServices().subscribe({
      next: (res: any) => {
        this.services = res;
      },
      error: (err: any) => {
        console.error('Error loading services', err);
      }
    });
  }

  onSaveService() {
    const payload = {
      serviceName: this.serviceObj.serviceName,
      description: this.serviceObj.description,
      rate: this.serviceObj.rate,
      isActive: this.serviceObj.isActive
    };

    if (this.editMode && this.serviceObj.serviceId) {
      this.masterSrv.updateService(this.serviceObj.serviceId, payload).subscribe({
        next: () => {
          this.loadServices();
          this.resetForm();
          alert('Service updated successfully');
        },
        error: (err: any) => {
          console.error('Error updating service', err);
        }
      });
    } else {
      this.masterSrv.createNewService(payload).subscribe({
        next: () => {
          this.loadServices();
          this.resetForm();
          alert('Service created successfully');
        },
        error: (err: any) => {
          console.error('Error creating service', err);
        }
      });
    }
  }

  onEditService(service: any) {
    this.editMode = true;
    this.serviceObj = {
      serviceId: service.serviceId,
      serviceName: service.serviceName,
      description: service.description || '',
      rate: service.rate || null,
      isActive: service.isActive ?? true
    };
  }

  onDeleteService(service: any) {
    const serviceId = service?.serviceId ?? service?.id;
    if (serviceId === undefined || serviceId === null) {
      console.error('Unable to delete service: missing id', service);
      return;
    }

    if (!confirm('Delete this service?')) {
      return;
    }

    this.masterSrv.deleteService(serviceId).subscribe({
      next: () => {
        this.services = this.services.filter((item) => item.serviceId !== serviceId && item.id !== serviceId);
        alert('Service deleted successfully');
      },
      error: (err: any) => {
        console.error('Error deleting service', err);
      }
    });
  }

  onCancel() {
    this.resetForm();
  }

  resetForm() {
    this.editMode = false;
    this.serviceObj = {
      serviceId: null,
      serviceName: '',
      description: '',
      rate: null,
      isActive: true
    };
  }
}
