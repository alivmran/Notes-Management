import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { NoteService } from '../../services/note';
import { Note } from '../../models/note';
import { QuillModule } from 'ngx-quill';

@Component({
  selector: 'app-note-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, QuillModule],
  templateUrl: './note-edit.html',
  styleUrl: './note-edit.css'
})
export class NoteEdit implements OnInit {
  note: Note = { title: '', content: '', tags: [], isPinned: false };
  tagsInput: string = '';
  id: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private noteService: NoteService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) {
      this.noteService.getNote(this.id).subscribe({
        next: (note) => {
          this.note = note;
          this.tagsInput = this.note.tags ? this.note.tags.join(', ') : '';
          this.cdr.detectChanges();
        },
        error: (error) => {
          console.error(error);
          this.router.navigate(['/']);
        }
      });
    }
  }

  onSubmit(): void {
    if (!this.note.title || !this.note.content || !this.id) return;
    this.note.tags = this.tagsInput.split(',').map(t => t.trim()).filter(t => t);
    this.noteService.updateNote(this.id, this.note).subscribe(() => {
      this.router.navigate(['/note', this.id]);
    });
  }
}
