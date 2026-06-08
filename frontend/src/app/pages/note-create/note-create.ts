import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { NoteService } from '../../services/note';
import { Note } from '../../models/note';
import { QuillModule } from 'ngx-quill';

@Component({
  selector: 'app-note-create',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, QuillModule],
  templateUrl: './note-create.html',
  styleUrl: './note-create.css'
})
export class NoteCreate {
  note: Note = { title: '', content: '', tags: [], isPinned: false };
  tagsInput: string = '';

  constructor(private noteService: NoteService, private router: Router) {}

  onSubmit(): void {
    if (!this.note.title || !this.note.content) return;
    this.note.tags = this.tagsInput.split(',').map(t => t.trim()).filter(t => t);
    this.noteService.createNote(this.note).subscribe({
      next: () => this.router.navigate(['/']),
      error: (err) => console.error(err)
    });
  }
}
