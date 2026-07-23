import { Component, HostListener } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ConfiguracoesSite } from 'src/app/entities/configuracoesSite';
import { Configuracoes } from 'src/app/entities/configuracoes';
import { ProductService } from 'src/app/services/product-service';
declare var $:any;

@Component({
  selector: 'app-page-share-catalogo',
  templateUrl: './page-share-catalogo.component.html',
  styleUrls: ['./page-share-catalogo.component.css']
})
export class PageShareCatalogoComponent {

  SITE:ConfiguracoesSite;

  public page:number = 0;
  public totalPages:number;
  public totalElements:number;
  public pageSize:number = 36;
  public products;
  public toScroll:boolean = true;
  public rows: any[] = [];
  public API_IMAGENS:String;
  public hash;
  public mostraPreco;
  
  constructor(private route: ActivatedRoute,
              private router:Router,
              public productService:ProductService) { 
    this.SITE = Configuracoes.SITE;
    this.API_IMAGENS = Configuracoes.API_IMAGENS;
    this.route.params.subscribe(params=>{
      console.log('params', params);
      
      if(params['hash']){
        this.hash = params['hash'];
        this.productService.getShare(this.hash, 
        function(resp){
          let share = JSON.parse(resp.share);
          console.log(share);
          this.productService.tabelaSelecionada = share.tabela;
          this.productService.filialSelecionada = share.filial;
          this.productService.filtro = share.filtro;
          this.mostraPreco = share.mostraPreco;
          this.productService.mostraComFotoModo = share.mostraComFotoModo;
          this.productService.somenteDisponiveis = share.somenteDisponiveis;
          this.selectByPage(0, true);
        }.bind(this),
        function(error){
          this.notFound();
        }.bind(this));
      }
      else{
        this.notFound();
      }
    });
  }

  notFound(){
    this.router.navigate(['notfound'], { skipLocationChange: true, replaceUrl: false });
  }

  selectByPage(page, force=false) {
    if(!force && (page >= this.totalPages)){
      this.toScroll = false;
      return;
    }
    this.page = page;
    
    if(page == 0){
      this.products = [];
    }
    this.productService.catalogoShared(this.hash, page, this.pageSize, this.callbackProducts.bind(this));
  }

  callbackProducts(resp) {
    let pages = resp['produtos'];
    this.toScroll = true;
    this.totalPages = pages.totalPages;
    this.totalElements = pages.totalElements;
    if(pages.content){
      for(var i = 0; i < pages.content.length; i++){          
        this.products.push(pages.content[i])
      }
    }
    if(this.totalPages == 0 && this.totalElements == 1 && this.products.length == 1){
      //this.router.navigate(['/produto/' + this.products[0].id]);
      //this.removeBusca();
    }
    
  }

  onSortChange(event){
    let value = event.target.value;
    if(!value)
      return;

    if(value == 1){
      this.productService.ordem = "data";
    }
    if(value == 2 || value == 3){
      this.productService.ordem = "descricao";
    }
    else if(value == 4 || value == 5){
      this.productService.ordem = "preco";
    }
    
    this.productService.direcao = "DESC";
    if(value == 2 || value == 5){
      this.productService.direcao = "ASC";
    }

    this.selectByPage(0, true);
  }

  @HostListener("window:scroll")
  onWindowScroll() {
    let elementTop = $('#catalogo-footer').offset().top;
    let elementBottom = elementTop + $('#catalogo-footer').outerHeight();
    let viewportTop = $(window).scrollTop();
    let viewportBottom = viewportTop + $(window).height();
    if(elementBottom > viewportTop && elementTop < viewportBottom) {
      if(this.toScroll){
        this.toScroll = false;
        this.selectByPage(this.page + 1);
      }
    }
  }

}
