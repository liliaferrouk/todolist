import { Component } from '@angular/core';
import { Todo } from '../../model/todo';
import { TodoComponent } from '../todo/todo';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [TodoComponent],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css'
})

export class TodoList {
  todos: Todo[] = [];

  ngOnInit(): void {
    this.todos = [
      { id: 1, name: 'todo1', completed: false },
      { id: 2, name: 'todo2', completed: true },
      { id: 3, name: 'todo3', completed: false }
    ];
  }
}
