import { Component, computed, input, signal } from '@angular/core';


@Component({
  imports: [],
  selector: 'app-button',
  styleUrl: './button.css',
  template: `<button [class]="buttonStyle()">{{label()}}</button>`
})


export class Button {
  public label = input.required<string>();
  public buttonType = input.required<buttonType>();

  protected buttonStyle = computed(() => `${this.buttonType()}-btn`)
}

type buttonType = 'primary' | 'secondary';
