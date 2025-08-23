import { Component, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface UserPBD {
  id: string;
  username: string;
  fullName: string;
  departmentCode: string;
  accessLevel: string;
  ldapEnabled: boolean;
  status: 'active' | 'inactive';
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  // Sidebar state
  sidebarCollapsed = signal<boolean>(false);
  mobileMenuHidden = signal<boolean>(true);

  // Search and filter signals
  searchType = signal<string>('');
  batchId = signal<string>('');
  
  // User data
  users = signal<UserPBD[]>([]);
  selectedUsers = signal<string[]>([]);
  
  // Loading state
  loading = signal<boolean>(false);
  
  // Computed properties
  allSelected = computed(() => {
    const userIds = this.users().map(u => u.id);
    return userIds.length > 0 && userIds.every(id => this.selectedUsers().includes(id));
  });
  
  someSelected = computed(() => {
    const selected = this.selectedUsers();
    const userIds = this.users().map(u => u.id);
    return selected.length > 0 && selected.length < userIds.length;
  });

  // Sidebar methods
  toggleSidebar(): void {
    if (typeof window !== 'undefined') {
      // On mobile, toggle mobile menu visibility
      if (window.innerWidth < 1024) {
        this.mobileMenuHidden.update(hidden => !hidden);
      } else {
        // On desktop, toggle sidebar collapse
        this.sidebarCollapsed.update(collapsed => !collapsed);
      }
    }
  }

  closeMobileMenu(): void {
    this.mobileMenuHidden.set(true);
  }

  // Initialize mobile menu state based on screen size
  private initializeMobileState(): void {
    if (typeof window !== 'undefined') {
      this.mobileMenuHidden.set(window.innerWidth < 1024);
      
      // Listen for resize events
      window.addEventListener('resize', () => {
        if (window.innerWidth >= 1024) {
          this.mobileMenuHidden.set(true);
        }
      });
    }
  }

  ngOnInit(): void {
    this.initializeMobileState();
  }

  // Search type setter
  setSearchType(value: string): void {
    this.searchType.set(value);
  }

  // Batch ID setter
  setBatchId(value: string): void {
    this.batchId.set(value);
  }

  // Search functionality
  search(): void {
    if (!this.searchType()) {
      alert('กรุณาเลือกประเภทการค้นหา');
      return;
    }

    this.loading.set(true);
    
    // Simulate API call
    setTimeout(() => {
      // Mock data for demonstration
      const mockUsers: UserPBD[] = [
        {
          id: '1',
          username: 'user001',
          fullName: 'นายสมชาย ใจดี',
          departmentCode: 'IT001',
          accessLevel: 'Admin',
          ldapEnabled: true,
          status: 'active'
        },
        {
          id: '2',
          username: 'user002',
          fullName: 'นางสาวสุภาพร รักดี',
          departmentCode: 'FN002',
          accessLevel: 'User',
          ldapEnabled: false,
          status: 'inactive'
        },
        {
          id: '3',
          username: 'user003',
          fullName: 'นายพิเชษฐ์ ทำดี',
          departmentCode: 'HR003',
          accessLevel: 'Manager',
          ldapEnabled: true,
          status: 'active'
        }
      ];

      // Filter based on search criteria
      let filteredUsers = mockUsers;
      
      if (this.batchId()) {
        // In real implementation, filter by batch ID
        filteredUsers = mockUsers.filter(user => 
          user.username.includes(this.batchId()) || 
          user.departmentCode.includes(this.batchId())
        );
      }

      this.users.set(filteredUsers);
      this.selectedUsers.set([]);
      this.loading.set(false);
    }, 1000);
  }

  // Selection management
  toggleSelection(userId: string, checked: boolean): void {
    const selected = this.selectedUsers();
    if (checked) {
      this.selectedUsers.set([...selected, userId]);
    } else {
      this.selectedUsers.set(selected.filter(id => id !== userId));
    }
  }

  toggleAllSelection(checked: boolean): void {
    if (checked) {
      const allUserIds = this.users().map(u => u.id);
      this.selectedUsers.set(allUserIds);
    } else {
      this.selectedUsers.set([]);
    }
  }

  isSelected(userId: string): boolean {
    return this.selectedUsers().includes(userId);
  }

  // Action methods
  createUser(): void {
    console.log('Creating new user...');
    // Navigate to create user form or open modal
  }

  deleteUsers(): void {
    const selected = this.selectedUsers();
    if (selected.length === 0) return;

    if (confirm(`คุณต้องการลบผู้ใช้ ${selected.length} คนใช่หรือไม่?`)) {
      console.log('Deleting users:', selected);
      // Implement delete functionality
      const currentUsers = this.users();
      const remainingUsers = currentUsers.filter(user => !selected.includes(user.id));
      this.users.set(remainingUsers);
      this.selectedUsers.set([]);
    }
  }

  editUser(user: UserPBD): void {
    console.log('Editing user:', user);
    // Navigate to edit form or open modal
  }
}