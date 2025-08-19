import { Component, signal, computed, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { GroupMailItem, SearchFilters } from '../../shared/interfaces';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule]
})
export class HomeComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  // Signals for reactive state management
  protected readonly searchFilters = signal<SearchFilters>({
    reportType: '',
    position: '',
    batchId: '',
    reportDate: '',
    orgAnalyst: '',
    areaAnalyst: '',
    regionAnalyst: ''
  });
  
  protected readonly groupMailName = signal('');
  protected readonly groupMailData = signal<GroupMailItem[]>([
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
  
  protected readonly isLoading = signal(false);
  
  // User info from auth service
  protected readonly user = this.authService.user;
  
  // Computed values
  protected readonly selectedItems = computed(() => 
    this.groupMailData().filter(item => item.selected)
  );
  
  protected readonly hasSelectedItems = computed(() => 
    this.selectedItems().length > 0
  );
  
  protected readonly allItemsSelected = computed(() => 
    this.groupMailData().length > 0 && 
    this.groupMailData().every(item => item.selected)
  );
  
  // Form methods
  resetForm(): void {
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
  
  searchReports(): void {
    this.isLoading.set(true);
    console.log('Searching reports...', this.searchFilters());
    // Simulate API call
    setTimeout(() => {
      this.isLoading.set(false);
    }, 1000);
  }
  
  updateSearchFilter(field: keyof SearchFilters, value: string): void {
    this.searchFilters.update(filters => ({
      ...filters,
      [field]: value
    }));
  }
  
  onSelectChange(field: keyof SearchFilters, event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.updateSearchFilter(field, target.value);
  }
  
  onInputChange(field: keyof SearchFilters, event: Event): void {
    const target = event.target as HTMLInputElement;
    this.updateSearchFilter(field, target.value);
  }
  
  onGroupMailChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.groupMailName.set(target.value);
  }
  
  // Group mail methods
  mapGroupMail(): void {
    console.log('Mapping group mail...');
  }
  
  createGroupMail(): void {
    console.log('Creating group mail...');
  }
  
  approveSelected(): void {
    const selected = this.selectedItems();
    console.log('Approving selected items...', selected);
  }
  
  deleteSelected(): void {
    const selected = this.selectedItems();
    console.log('Deleting selected items...', selected);
    // Remove selected items
    this.groupMailData.update(items => 
      items.filter(item => !item.selected)
    );
  }
  
  rejectSelected(): void {
    const selected = this.selectedItems();
    console.log('Rejecting selected items...', selected);
  }
  
  toggleItemSelection(id: string): void {
    this.groupMailData.update(items =>
      items.map(item =>
        item.id === id ? { ...item, selected: !item.selected } : item
      )
    );
  }
  
  toggleAllSelection(): void {
    const allSelected = this.groupMailData().every(item => item.selected);
    this.groupMailData.update(items =>
      items.map(item => ({ ...item, selected: !allSelected }))
    );
  }

  async logout(): Promise<void> {
    await this.authService.logout();
  }
}
