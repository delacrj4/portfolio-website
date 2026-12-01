import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-contact',
  styleUrl: './contact.scss',
  templateUrl: './contact.html',
})
export class Contact {
  protected readonly recipient: string = '';
  protected readonly form = new FormGroup({
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    subject: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    message: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  protected openDraft(): void {
    const { email, subject, message } = this.form.getRawValue();
    if (!this.recipient || this.form.invalid || !subject.trim() || !message.trim()) return;

    const body = `Reply email: ${email}\r\n\r\n${message.trim()}`;
    window.location.href = `mailto:${this.recipient}?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(body)}`;
  }
}
