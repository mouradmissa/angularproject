import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> f5df84cc9a07acfb410a0432e4698b6b37b554d5

import { EventsRoutingModule } from './events-routing.module';
import { EventsComponent } from './events.component';
import { EventDetailsComponent } from './event-details/event-details.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ListEventComponent } from './list-event/list-event.component';
import { CardComponent } from './card/card.component';
import { CapitalizeFirstPipe } from '../../shared/pipes/capitalize-first.pipe';
import { AddEventComponent } from './add-event/add-event.component';
import { ParticipationFormComponent } from './participation-form/participation-form.component';

@NgModule({
  declarations: [EventsComponent,ListEventComponent, EventDetailsComponent, CardComponent,CapitalizeFirstPipe, AddEventComponent, ParticipationFormComponent],
  imports: [CommonModule, EventsRoutingModule, FormsModule,ReactiveFormsModule],
})
export class EventsModule {}
<<<<<<< HEAD
=======
=======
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
>>>>>>> 6630fcb221bcb674754fd7707c248d026a228a1e
>>>>>>> f5df84cc9a07acfb410a0432e4698b6b37b554d5
