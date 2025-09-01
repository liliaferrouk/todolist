import { Component, Input } from '@angular/core';
import { Todo } from '../../model/todo';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [],
  templateUrl: './todo.html',
  styleUrl: './todo.css'
})
export class TodoComponent {
  @Input() myTodo!: Todo; // Variable qui recevra l'objet Todo du composant parent

  // basculer l'état completed de la tâche
  toggleCompleted(): void {
    this.myTodo.completed = !this.myTodo.completed;
  }
}
