import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
<<<<<<< HEAD
import { EventsComponent } from './events.component';
import { ListEventComponent } from './list-event/list-event.component';
import { EventDetailsComponent } from './event-details/event-details.component';
=======
<<<<<<< HEAD
import { EventsComponent } from './events.component';
import { ListEventComponent } from './list-event/list-event.component';
import { EventDetailsComponent } from './event-details/event-details.component';
=======
import { ListEventComponent } from './list-event/list-event.component';
import { EventDetailComponent } from './event-detail/event-detail.component';
>>>>>>> 6630fcb221bcb674754fd7707c248d026a228a1e
>>>>>>> f5df84cc9a07acfb410a0432e4698b6b37b554d5
import { AddEventComponent } from './add-event/add-event.component';
import { ParticipationFormComponent } from './participation-form/participation-form.component';

const routes: Routes = [
<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> f5df84cc9a07acfb410a0432e4698b6b37b554d5
  {
    path: '',
    component: EventsComponent,
    children: [
      { path: '', component: ListEventComponent },
      { path: 'add', component: AddEventComponent },
      { path: ':id', component: EventDetailsComponent }, 
      { path: 'participate/:id/:prix', component: ParticipationFormComponent },
    ],
  },
  {
    path: 'tests',
    loadChildren: () => import('./test/test.module').then((m) => m.TestModule),
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EventsRoutingModule {}
<<<<<<< HEAD
=======
=======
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
>>>>>>> 6630fcb221bcb674754fd7707c248d026a228a1e
>>>>>>> f5df84cc9a07acfb410a0432e4698b6b37b554d5
