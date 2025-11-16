import { Component, Input, OnInit } from '@angular/core';
import { StudentService } from '../../../services/student';
import { Student } from '../../../models/student';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student-details',
  imports: [CommonModule],
  templateUrl: './student-details.html',
  styleUrl: './student-details.css',
})
export class StudentDetails {

student: Student | undefined;

  constructor(private studentService: StudentService) {}

  @Input() 
  set studentId(id: number | null) {
    if(id !== null) {
      this.student = this.studentService.getById(id);
    } else {
      this.student = undefined;
    }
  }
}
