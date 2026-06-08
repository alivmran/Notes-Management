export interface Note {
  _id?: string;
  title: string;
  content: string;
  tags?: string[];
  isPinned?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}
