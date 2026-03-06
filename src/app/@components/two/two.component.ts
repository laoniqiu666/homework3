import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-two',
  imports: [],
  templateUrl: './two.component.html',
  styleUrl: './two.component.scss'
})
export class TwoComponent {



 constructor(private router: Router) {}

  goNext() {
    this.router.navigate(['/three']);
}
}
