import { Component, signal, computed, inject, WritableSignal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookService } from '../book.service';
import { Book } from '../Book.model';
import { catchError, of, Subject, switchMap, startWith, tap } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css'
})
export class BookList {
  private bookService = inject(BookService);

  private refresh$ = new Subject<void>();
  
  searchText = signal('');
  activeSearchTerm = signal('');
  errorMessage = signal<string | null>(null);

  books = toSignal(
    this.refresh$.pipe(
      startWith(null),
      switchMap(() => this.bookService.getBooks().pipe(
        catchError(err => {
          this.errorMessage.set(err.message);
          return of([]);
        })
      ))
    ),
    { initialValue: [] as Book[] }
  );

  filteredBooks = computed(() => {
    const term = this.activeSearchTerm().toLowerCase();
    return this.books().filter(b => b.title.toLowerCase().includes(term));
  });

  totalAvailable = computed(() => 
    this.filteredBooks().filter(b => b.available).length
  );

  performSearch() {
    this.activeSearchTerm.set(this.searchText());
  }

  toggleAvailability(id: number) {
    const book = this.books().find(b => b.id === id);
    if (book) {
      const updatedStatus = { available: !book.available };
      this.bookService.updateBook(id, updatedStatus).subscribe({
        next: () => {
          this.refresh$.next();
        }
      });
    }
  }
}