import { Component } from '@angular/core';

import { Router } from '@angular/router';

@Component({
  selector: 'app-business',
  standalone: true,
  imports: [],
  templateUrl: './business.html',
  styleUrl: './business.css',
})
export class Business {
  constructor(private router: Router) { }

  navigateTo(path: string) {
    this.router.navigate([path]);
  }
}
