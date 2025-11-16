import { Component } from '@angular/core';
import { StudentService } from '../../../services/student';
import { Student } from '../../../models/student';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-student-add',
  imports: [CommonModule, FormsModule ,RouterModule ,RouterLink],
  templateUrl: './student-add.html',
  styleUrl: './student-add.css',
})
export class StudentAdd {
newStudent: Student = new Student(0, '', 0);

  constructor(private route: ActivatedRoute,
    private router: Router, private studentService: StudentService) {}

  addStudent() {
    if(this.newStudent.name && this.newStudent.age > 0) {
      this.studentService.add(this.newStudent);
      this.newStudent = new Student(0, '', 0);
      // alert('Student added successfully!');
            this.router.navigate(['/students']);


    }
     else {
      alert('Please enter valid data.');
    }
  }
}
