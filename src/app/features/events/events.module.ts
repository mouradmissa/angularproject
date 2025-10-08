import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <-- pour ngModel
import { RouterModule } from '@angular/router'; // <-- utile pour les routes internes

import { EventsRoutingModule } from './events-routing.module';
import { EventsComponent } from './events.component';
import { ListEventComponent } from './list-event/list-event.component'; // <-- ajoute ton composant ici

@NgModule({
  declarations: [
    EventsComponent,
    ListEventComponent
  ],
  imports: [
    CommonModule,      // <-- contient les pipes natifs comme uppercase, date, etc.
    FormsModule,       // <-- permet [(ngModel)]
    RouterModule,
    EventsRoutingModule
  ]
})
export class EventsModule { }
