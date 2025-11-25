import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListEventComponent } from './list-event/list-event.component';
import { EventDetailComponent } from './event-detail/event-detail.component';
import { AddEventComponent } from './add-event/add-event.component';
import { ParticipationFormComponent } from './participation-form/participation-form.component';

const routes: Routes = [
  { path: 'add', component: AddEventComponent },
  { path: 'participate/:id/:price', component: ParticipationFormComponent },
  { path: ':id', component: EventDetailComponent },
  { path: '', component: ListEventComponent } 
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EventsRoutingModule { }
