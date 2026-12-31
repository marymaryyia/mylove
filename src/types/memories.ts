export interface MemoryPhoto {
  id: string;
  src: string;
  caption: string;
  dateLabel: string;
  objectPosition?: string;
  isDefault?: boolean;
  createdAt: number;
}
