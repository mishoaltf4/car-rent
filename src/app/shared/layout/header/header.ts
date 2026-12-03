import { Component, HostListener, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header{
  protected isMobilyLayout = signal<boolean>(false);
  protected windowWidth = signal<number>(window.innerWidth);

  @HostListener('window:resize')
  onResize() {
    this.windowWidth.set(window.innerWidth);

    if(this.windowWidth() < 768){
      this.isMobilyLayout.set(true);
    }else{
      this.isMobilyLayout.set(false);
    }
  }

  ngOnInit(){
    this.isMobilyLayout.set(this.windowWidth() < 768)
  }
}
