import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  formData = { name: '', email: '', subject: '', message: '' };

  onSubmit() {
    const { name, email, subject, message } = this.formData;
    const body = `Name: ${name}%0AEmail: ${email}%0A%0A${message}`;
    window.location.href =
      `mailto:geethasasikumar2712@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
  }
}