import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
  // Form data for search filters
  reportType = '';
  position = '';
  batchId = '';
  reportDate = '';
  orgAnalyst = '';
  areaAnalyst = '';
  regionAnalyst = '';
  
  // Group mail section
  groupMailName = '';
  
  // Table data (mock data for now)
  groupMailData: any[] = [];
  
  // Form methods
  resetForm() {
    this.reportType = '';
    this.position = '';
    this.batchId = '';
    this.reportDate = '';
    this.orgAnalyst = '';
    this.areaAnalyst = '';
    this.regionAnalyst = '';
  }
  
  searchReports() {
    console.log('Searching reports...');
    // Implementation for search functionality
  }
  
  // Group mail methods
  mapGroupMail() {
    console.log('Mapping group mail...');
  }
  
  createGroupMail() {
    console.log('Creating group mail...');
  }
  
  approveSelected() {
    console.log('Approving selected items...');
  }
  
  deleteSelected() {
    console.log('Deleting selected items...');
  }
  
  rejectSelected() {
    console.log('Rejecting selected items...');
  }
}