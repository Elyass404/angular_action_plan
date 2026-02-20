
import { Component, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Book } from "../Book.model";

@Component({
  selector: 'app-book-list',
  imports: [FormsModule], 
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookList {

  searchText = signal('');
  
  books = signal<Book[]>([
    { id: 1, title: 'Youcode programmin', author: 'youcode', available: true, category: 'dev', publishedYear: 2024, rating: 10 },
    { id: 2, title: 'angular book', author: 'ilyass mar', available: false, category: 'dev', publishedYear: 2023, rating:8 },
    { id: 3, title: 'javaroot', author: 'ilmar', available: true, category: 'class', publishedYear: 2025, rating: 9 }
  
  ]);

  
  
  searchLength = computed(() => this.searchText().length);

  totalAvailable = computed(() => 
    this.books().filter(book => book.available).length
  );


  toggleAvailability(id: number) {
    this.books.update(currentBooks => 
      currentBooks.map(b => b.id === id ? { ...b, available: !b.available } : b)
    );
  }

}
