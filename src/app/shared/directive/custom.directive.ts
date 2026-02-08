import { Directive, ElementRef, HostListener, OnInit, Renderer2 } from "@angular/core";


@Directive({
    selector:'[setcolor]'
})
export class customDirective implements OnInit{

    customColor:string=''
constructor(private ele:ElementRef, private render:Renderer2){

}
    ngOnInit(): void {
    
    }


@HostListener('mouseenter')
mousehover(){
    this.render.setStyle(this.ele.nativeElement,'background-color','pink')
}

@HostListener('mouseout')
mouseout(){
    this.render.setStyle(this.ele.nativeElement,'background-color','orange')

}

}