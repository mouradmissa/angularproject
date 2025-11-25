import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { EventsRoutingModule } from './events-routing.module';
import { EventsComponent } from './events.component';
import { ListEventComponent } from './list-event/list-event.component';
import { EventDetailComponent } from './event-detail/event-detail.component';
import { CardComponent } from './card/card.component';
import { AddEventComponent } from './add-event/add-event.component';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ParticipationFormComponent } from './participation-form/participation-form.component';

@NgModule({
  declarations: [
    EventsComponent,
    ListEventComponent,
    EventDetailComponent,
    CardComponent,
    AddEventComponent,
    ParticipationFormComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    EventsRoutingModule
  ]
})
export class EventsModule { }
