import { Component, OnInit } from '@angular/core';
import { players } from '../../const/player';
import { IPlayer } from '../../models/player';

@Component({
  selector: 'app-player',
  templateUrl: './player.component.html',
  styleUrls: ['./player.component.scss']
})
export class PlayerComponent implements OnInit {
plyrArr:Array<IPlayer>=players
seachValue:string=''
  constructor() { }

  ngOnInit(): void {
  }

}
