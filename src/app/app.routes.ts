import { Routes } from '@angular/router';
import { StudentList } from './components/Students/student-list/student-list';
import { StudentAdd } from './components/Students/student-add/student-add';
import { StudentDetails } from './components/Students/student-details/student-details';
import { StudentUpdate } from './components/Students/student-update/student-update';

export const routes: Routes = [
    { path: '', redirectTo: 'students', pathMatch: 'full' },
  { path: 'students', component:  StudentList },
  { path: 'students/add', component: StudentAdd },
  { path: 'students/:id', component: StudentDetails },
    { path: 'students/update/:id', component: StudentUpdate },

  {path: '**', redirectTo: 'students'}
//   { path: 'students/delete/:id', component: StudentDeleteComponent }
];
