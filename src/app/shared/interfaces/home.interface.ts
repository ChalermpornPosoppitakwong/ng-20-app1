export interface GroupMailItem {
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

export interface SearchFilters {
  reportType: string;
  position: string;
  batchId: string;
  reportDate: string;
  orgAnalyst: string;
  areaAnalyst: string;
  regionAnalyst: string;
}

export interface HomeState {
  searchFilters: SearchFilters;
  groupMailData: GroupMailItem[];
  groupMailName: string;
  isLoading: boolean;
}
