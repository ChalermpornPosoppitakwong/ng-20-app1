import { Component, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface GroupMailItem {
  id: string;
  name: string;
  status: string;
  count: number;
  details: string;
  emailStatus: string;
  dataUpdate: string;
  collectDate: string;
  workDate: string;
  batchNote: string;
  selected: boolean;
}

interface SearchFilters {
  reportType: string;
  position: string;
  batchId: string;
  reportDate: string;
  orgAnalyst: string;
  areaAnalyst: string;
  regionAnalyst: string;
}

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent {
  // Signals for reactive state management
  searchFilters = signal<SearchFilters>({
    reportType: '',
    position: '',
    batchId: '',
    reportDate: '',
    orgAnalyst: '',
    areaAnalyst: '',
    regionAnalyst: ''
  });
  
  groupMailName = signal('');
  groupMailData = signal<GroupMailItem[]>([
    {
      id: '1',
      name: 'IT Support Team',
      status: 'active',
      count: 15,
      details: 'Internal support group',
      emailStatus: 'sent',
      dataUpdate: '2025-08-20',
      collectDate: '2025-08-19',
      workDate: '2025-08-21',
      batchNote: 'Regular batch',
      selected: false
    },
    {
      id: '2', 
      name: 'Finance Department',
      status: 'pending',
      count: 8,
      details: 'Finance team communication',
      emailStatus: 'pending',
      dataUpdate: '2025-08-20',
      collectDate: '2025-08-19',
      workDate: '2025-08-22',
      batchNote: 'Urgent review',
      selected: false
    }
  ]);
  isLoading = signal(false);
  
  // Computed values
  selectedItems = computed(() => 
    this.groupMailData().filter(item => item.selected)
  );
  
  hasSelectedItems = computed(() => 
    this.selectedItems().length > 0
  );
  
  // Form methods
  resetForm() {
    this.searchFilters.set({
      reportType: '',
      position: '',
      batchId: '',
      reportDate: '',
      orgAnalyst: '',
      areaAnalyst: '',
      regionAnalyst: ''
    });
  }
  
  searchReports() {
    this.isLoading.set(true);
    console.log('Searching reports...', this.searchFilters());
    // Simulate API call
    setTimeout(() => {
      this.isLoading.set(false);
    }, 1000);
  }
  
  updateSearchFilter(field: keyof SearchFilters, value: string) {
    this.searchFilters.update(filters => ({
      ...filters,
      [field]: value
    }));
  }
  
  onSelectChange(field: keyof SearchFilters, event: Event) {
    const target = event.target as HTMLSelectElement;
    this.updateSearchFilter(field, target.value);
  }
  
  onInputChange(field: keyof SearchFilters, event: Event) {
    const target = event.target as HTMLInputElement;
    this.updateSearchFilter(field, target.value);
  }
  
  onGroupMailChange(event: Event) {
    const target = event.target as HTMLSelectElement;
    this.groupMailName.set(target.value);
  }
  
  // Computed for template usage
  allItemsSelected = computed(() => 
    this.groupMailData().length > 0 && 
    this.groupMailData().every(item => item.selected)
  );
  
  // Group mail methods
  mapGroupMail() {
    console.log('Mapping group mail...');
  }
  
  createGroupMail() {
    console.log('Creating group mail...');
  }
  
  approveSelected() {
    const selected = this.selectedItems();
    console.log('Approving selected items...', selected);
  }
  
  deleteSelected() {
    const selected = this.selectedItems();
    console.log('Deleting selected items...', selected);
    // Remove selected items
    this.groupMailData.update(items => 
      items.filter(item => !item.selected)
    );
  }
  
  rejectSelected() {
    const selected = this.selectedItems();
    console.log('Rejecting selected items...', selected);
  }
  
  toggleItemSelection(id: string) {
    this.groupMailData.update(items =>
      items.map(item =>
        item.id === id ? { ...item, selected: !item.selected } : item
      )
    );
  }
  
  toggleAllSelection() {
    const allSelected = this.groupMailData().every(item => item.selected);
    this.groupMailData.update(items =>
      items.map(item => ({ ...item, selected: !allSelected }))
    );
  }
}