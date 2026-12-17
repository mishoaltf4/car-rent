import { Component, computed, input, signal } from '@angular/core';

@Component({
  selector: 'app-button',
  styleUrl: './button.css',
  host: {
    '[class]': 'styles()',
    style: 'display: block', // or in button.css: :host { display: block }
  },
  template: `<button [class]="buttonStyle()">{{ label() }}</button>`,
})
export class Button {
  public label = input.required<string>();
  public buttonType = input.required<buttonType>();
  public styles = input<string>();

  protected buttonStyle = computed(() => `${this.buttonType()}-btn`);
}

type buttonType = 'primary' | 'secondary';
