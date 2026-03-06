import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-one',
  imports: [ FormsModule ],
  templateUrl: './one.component.html',
  styleUrl: './one.component.scss'
})
export class OneComponent {
  email: string = '';

  constructor(private router: Router) {}

  submit() {
    if (this.email=="") {
      alert('請填寫 Email ');
      // return; // Email 空就不跳頁
    }else{
       console.log('Email:', this.email);
    this.router.navigate(['/two']);
    }


  }
  }
