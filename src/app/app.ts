import { Component, signal } from '@angular/core';
import { BookList } from './book-list/book-list.component';

@Component({
  selector: 'app-root',
  imports: [ BookList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('action_plan');
}
