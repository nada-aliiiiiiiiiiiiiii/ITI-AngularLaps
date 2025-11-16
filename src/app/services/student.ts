
import { Injectable } from '@angular/core';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private students: Student[] = [
    new Student(1, "Nada", 24),
    new Student(2, "Nouran", 22),
    new Student(3, "Omar", 20)
  ];

  getAll(): Student[] {
    return this.students;
    console.log(this.students);
  }

  getById(id: number): Student | undefined {
    return this.students.find(s => s.id === id);
  }

  add(std: Student) {
    std.id = this.students[this.students.length - 1].id + 1;
    this.students.push(std);
  }

  delete(id: number) {
    this.students = this.students.filter(s => s.id !== id);
  }

  update(updated: Student) {
    let index = this.students.findIndex(s => s.id === updated.id);
    if (index !== -1) {
      this.students[index] = updated;
    }
  }
}
