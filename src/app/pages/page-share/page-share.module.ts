import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageShareRoutingModule, routingComponents } from './page-share-routing.module';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { AppModule } from 'src/app/app.module';
import { SimpleHtmlModule } from 'src/app/components/simple-html/simple-html.module';

@NgModule({
  imports: [
    CommonModule,
    PageShareRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    SimpleHtmlModule,
    TooltipModule.forRoot()
  ],
  declarations: [routingComponents]
})
export class PageShareModule { }