import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,          // ← must be present and true
  imports: [],                 // ← if navbar.html uses *ngIf/*ngFor etc, add CommonModule here
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {          // ← class name must match exactly what you import
  menuOpen = false;
}