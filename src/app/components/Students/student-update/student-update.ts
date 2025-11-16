import { Component, OnInit } from '@angular/core';
import { Student } from '../../../models/student';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentService } from '../../../services/student';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-update',
  imports: [CommonModule, FormsModule],
  templateUrl: './student-update.html',
  styleUrl: './student-update.css',
})
export class StudentUpdate implements OnInit {
 student!: Student | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private stdService: StudentService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.student = this.stdService.getById(id);
  }

  onUpdate() {
    if (this.student) {
      this.stdService.update(this.student);
      alert('Student updated successfully!');
      this.router.navigate(['/students']);
    }
  }
}
