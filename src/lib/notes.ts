import notesData from '../data/notes.json';

export interface PublicNote {
  id: string;
  date: string;
  time: string;
  text: string;
  tags?: string[];
}

export const notes: PublicNote[] = notesData;
