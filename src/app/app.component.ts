import { Component } from '@angular/core';
import { IPlayer } from './shared/models/player';
import { players } from './shared/const/player';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'customDirect-customPipe';

  data:string=`Method: Widely considered the most stylish trick in snowboarding, it involves grabbing the heel edge with the front hand and arching the board upward behind the back. It gets its name because everyone has their own "method" or signature way of tweaking it.
`


para:string='Widely considered the most stylish trick in snowboarding'
}
