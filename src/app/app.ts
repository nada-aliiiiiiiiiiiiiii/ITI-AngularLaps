import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { StudentList } from './components/Students/student-list/student-list';
import { StudentAdd } from './components/Students/student-add/student-add';
import { StudentDetails } from './components/Students/student-details/student-details';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet , StudentList ,StudentAdd ,StudentDetails ,RouterLink ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('AngularLec4');
    selectedId: number | null = null;

}
