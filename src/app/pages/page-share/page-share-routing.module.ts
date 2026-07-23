import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PageShareComponent } from './page-share.component';
import { PageShareCatalogoComponent } from './page-share-catalogo/page-share-catalogo.component';
import { PageShareProdutoComponent } from './page-share-produto/page-share-produto.component';

const routes: Routes = [

  { path: '', component: PageShareComponent },
  { path: ':hash/catalogo', component: PageShareCatalogoComponent },
  { path: ':hash/catalogo/produto/:id', component: PageShareProdutoComponent }
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PageShareRoutingModule { }
export const routingComponents = [
    PageShareComponent,
    PageShareCatalogoComponent,
    PageShareProdutoComponent
];