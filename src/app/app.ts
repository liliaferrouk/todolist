import { Component } from '@angular/core';
import { TodoList } from './component/todo-list/todo-list';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TodoList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'todolist';
}
