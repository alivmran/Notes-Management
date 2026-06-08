import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NoteService } from '../../services/note';
import { Note } from '../../models/note';

@Component({
  selector: 'app-note-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './note-list.html',
  styleUrl: './note-list.css'
})
export class NoteList implements OnInit {
  notes: Note[] = [];
  filteredNotes: Note[] = [];
  
  searchQuery: string = '';
  selectedTag: string = '';
  availableTags: string[] = [];

  constructor(private noteService: NoteService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadNotes();
  }

  loadNotes(): void {
    this.noteService.getNotes().subscribe({
      next: (notes) => {
        this.notes = notes;
        this.extractTags();
        this.filterNotes();
      },
      error: (error) => {
        console.error('Error fetching notes:', error);
      }
    });
  }

  extractTags(): void {
    const tagsSet = new Set<string>();
    this.notes.forEach(note => {
      if (note.tags) {
        note.tags.forEach(tag => tagsSet.add(tag));
      }
    });
    this.availableTags = Array.from(tagsSet).sort();
  }

  filterNotes(): void {
    let temp = this.notes;

    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      temp = temp.filter(n => n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q));
    }

    if (this.selectedTag) {
      temp = temp.filter(n => n.tags && n.tags.includes(this.selectedTag));
    }

    this.filteredNotes = temp;
    this.cdr.detectChanges();
  }

  selectTag(tag: string): void {
    if (this.selectedTag === tag) {
      this.selectedTag = ''; // toggle off
    } else {
      this.selectedTag = tag;
    }
    this.filterNotes();
  }

  deleteNote(id: string | undefined, event: Event): void {
    event.stopPropagation();
    event.preventDefault();
    if (id && confirm('Are you sure you want to delete this note?')) {
      this.noteService.deleteNote(id).subscribe(() => {
        this.loadNotes();
      });
    }
  }
}
