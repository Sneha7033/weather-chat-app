import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GptService } from '../gpt.service';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})
export class ChatComponent {
  prompt = '';
  loading = false;
  response = '';
  error?: string;

  constructor(private gpt: GptService) {}

  send() {
    this.error = undefined;
    if (!this.prompt.trim()) {
      this.error = 'Enter a message';
      return;
    }

    this.loading = true;
    this.response = '';

    // Use subscribe and check for undefined safely
    this.gpt.ask(this.prompt).subscribe({
      next: (res) => {
        // res may be undefined or missing .text, so handle it
        this.response = (res && res.text) ? res.text : 'No response';
      },
      error: () => {
        this.error = 'Error contacting server';
      },
      complete: () => {
        this.loading = false;
      }
    });
  }
}
