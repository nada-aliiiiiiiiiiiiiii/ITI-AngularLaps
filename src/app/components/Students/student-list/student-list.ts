import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { StudentService } from '../../../services/student';
import { Student } from '../../../models/student';
import { CommonModule } from '@angular/common';
import { StudentDetails } from '../student-details/student-details';
import { RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-student-list',
imports: [CommonModule , StudentDetails ,RouterModule,RouterLink],
templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentList implements OnInit {
students: Student[] = [];

  @Output() selectStudent = new EventEmitter<number>();


  constructor(private _studentService: StudentService) {}

  ngOnInit(): void {
    this.students = this._studentService.getAll();
  }

  onSelect(student: Student) {
    this.selectStudent.emit(student.id);
    console.log(student.id);
  }



  deleteStudent(id: number) {
  // const confirmDelete = confirm("Are you sure you want to delete this student?");

  // if (confirmDelete) {
    this._studentService.delete(id);
    this.students = this._studentService.getAll(); 
    // alert("Student deleted successfully!");
  // }
}

}
