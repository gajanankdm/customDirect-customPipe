import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { PlayerComponent } from './shared/component/player/player.component';
import { CustomDirectiveComponent } from './shared/component/custom-directive/custom-directive.component';
import { summarypipe } from './shared/pipes/summary.pipe';
import { FormsModule } from '@angular/forms';
import { filterypipe } from './shared/pipes/filter.pipe';
import { customDirective } from './shared/directive/custom.directive';

@NgModule({
  declarations: [
    AppComponent,
    PlayerComponent,
    CustomDirectiveComponent,
    summarypipe,
    filterypipe,
    customDirective

  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
