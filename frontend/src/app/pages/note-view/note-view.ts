import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { NoteService } from '../../services/note';
import { Note } from '../../models/note';

@Component({
  selector: 'app-note-view',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './note-view.html',
  styleUrl: './note-view.css'
})
export class NoteView implements OnInit {
  note: Note | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private noteService: NoteService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.noteService.getNote(id).subscribe({
        next: (note) => {
          this.note = note;
          this.cdr.detectChanges();
        },
        error: (error) => {
          console.error(error);
          this.router.navigate(['/']);
        }
      });
    }
  }

  deleteNote(): void {
    if (!this.note || !this.note._id) return;
    if (confirm('Are you sure you want to delete this note?')) {
      this.noteService.deleteNote(this.note._id).subscribe(() => {
        this.router.navigate(['/']);
      });
    }
  }
}
