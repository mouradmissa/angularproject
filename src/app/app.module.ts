import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
<<<<<<< HEAD
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';
=======
import { FormsModule } from '@angular/forms'; 
>>>>>>> 6630fcb221bcb674754fd7707c248d026a228a1e

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './layout/header/header.component';
import { FooterComponent } from './layout/footer/footer.component';
<<<<<<< HEAD
import { DataBindingComponent } from './data-binding/data-binding.component';
import { NotfoundComponent } from './notfound/notfound.component';
import { TestComponent } from './test/test.component';
=======
import { HomeComponent } from './layout/home/home.component';
import { NotFoundComponent } from './layout/not-found/not-found.component';
>>>>>>> 6630fcb221bcb674754fd7707c248d026a228a1e

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
<<<<<<< HEAD
    DataBindingComponent,
    NotfoundComponent,
    TestComponent,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideHttpClient()],
  bootstrap: [AppComponent],
})
export class AppModule {}
=======
    HomeComponent,
    NotFoundComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule 
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
>>>>>>> 6630fcb221bcb674754fd7707c248d026a228a1e
