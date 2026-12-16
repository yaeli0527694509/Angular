import { Directive, Host } from '@angular/core';
import { ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appDirectiveLesson10]',
})
export class DirectiveLesson10 {
  constructor(private el: ElementRef) {
    this.el.nativeElement.style.border = 'appDirectiveLesson10';
  }

  @HostListener('mouseover')
  onMouseOver() {
    if (!this.el.nativeElement.checkValidity()) {
      this.el.nativeElement.style.border = '2px solid red';
    }
  }

  @HostListener('mouseout')
  onMouseOut() {
    this.el.nativeElement.style.border = '';

    if (!this.el.nativeElement.checkValidity()) {
      this.el.nativeElement.style.borderRight = '2px solid red';
    }
  }

}