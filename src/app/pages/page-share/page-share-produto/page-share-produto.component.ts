import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ConfiguracoesSite } from 'src/app/entities/configuracoesSite';
import { Configuracoes } from 'src/app/entities/configuracoes';
import { ProductService } from 'src/app/services/product-service';
import { Product } from 'src/app/entities/product';
declare var $:any;
declare var ch:any;

@Component({
  selector: 'app-page-share-produto',
  templateUrl: './page-share-produto.component.html',
  styleUrls: ['./page-share-produto.component.css']
})
export class PageShareProdutoComponent {

  SITE:ConfiguracoesSite;

  private _imagens;
  set imagens(arr){
    if(arr){
      this._imagens = arr;
      this.init();
    }
  }
  get imagens(){
    return this._imagens;
  }

  public product:Product = { imagens:[], cores:[], estampas:[], especificacoes:[], tamanhos:[], estoques:[], precos:[] };
  public cores:[];
  public estampas:[];
  public tamanhos:[];
  public clientes:[];
  public corSelecionada;
  public API_IMAGENS:String;
  public hash;
  public mostraPreco;

  public isOk = false;

  public tabela;
  public filial;

  public preco;
  public precoPromocional;

  constructor(private router:Router,
              private route:ActivatedRoute,
              private productService:ProductService) { 
    this.SITE = Configuracoes.SITE;
    this.API_IMAGENS = Configuracoes.API_IMAGENS;

    this.route.params.subscribe(params=>{
      if(params['hash']){
        this.product.id = params['id'];
        this.hash = params['hash'];
        this.productService.getShare(this.hash, 
        function(resp){
          let share = JSON.parse(resp.share);
          console.log(share);
          this.tabela = share.tabela;
          this.filial = share.filial;
          this.productService.filtro = share.filtro;
          this.mostraPreco = share.mostraPreco;
          this.productService.findByIdShared(this.hash, this.product.id, 
            this.callback.bind(this), 
            function(error){
              this.notFound();
            }.bind(this)
          );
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

  callback(p) {  
    //console.log(p);
    this.isOk = true;
    this.product = p; 
    this.cores = p.cores;
    this.estampas = p.estampas;
    this.tamanhos = p.tamanhos;
    let imagens = [];
    if(this.cores.length){
      for(var i=0; i<this.cores.length; i++){
        let img = 'assets/no-product-image.jpg';
        this.product.imagens.forEach(imagem => {
          if(imagem.cor == this.cores[i]['id']){
            img = this.API_IMAGENS + 'produtos/' + imagem.nome;
          }
        });
        let temEstoque = false;
        if(this.filial){
          for(let x=0; x<this.product.estoques.length; x++){
            if(this.product.estoques[x]['cor'] == this.cores[i]['id'] && this.product.estoques[x]['filial'] == this.filial && this.product.estoques[x]['quantidade'] > 0){
              temEstoque = true;
              break;
            }
          }
        }
        else{
          for(let x=0; x<this.product.estoques.length; x++){
            if(this.product.estoques[x]['cor'] == this.cores[i]['id'] && this.product.estoques[x]['quantidade'] > 0){
              temEstoque = true;
              break;
            }
          }
        }
        imagens.push({cor: this.cores[i]['id'], descricao: this.cores[i]['descricao'], src: img, estoque: temEstoque}); 
      }
      imagens.sort((a, b) => {
        if(b.estoque && !a.estoque)
          return 1;
        else if(!b.estoque && a.estoque)
          return -1;
        else 
          return 0;
      });
      this.corSelecionada = imagens[0];
      this.imagens = imagens;
    }

    if(this.tabela){
      this.preco = this.product.tabelasPrecos[this.tabela].preco;
      this.precoPromocional = this.product.tabelasPrecos[this.tabela].precoPromocional;
    }
    else{
      let preco = 0;
      let precoPromocional = 0;
      for(let tab of Object.keys(this.product.tabelasPrecos)){
        if(this.product.tabelasPrecos[tab].preco > preco){
          preco = this.product.tabelasPrecos[tab].preco;
          precoPromocional = this.product.tabelasPrecos[tab].precoPromocional;
        }
      }
      if(preco > 0){
        this.preco = preco;
        this.precoPromocional = precoPromocional;
      }
    }
  }

  changeColorPhoto(e) {
    let cor = $(e.target).data('cor');
    if(!cor)
      return;

    for(var i=0;i<this.imagens.length;i++){
      if(cor == this.imagens[i].cor){
        this.corSelecionada = this.imagens[i];
        var zoomDefault = new ch.Zoom(ch('#chicoZoom')[0], {
          waiting: '<div class="spinner-border text-primary" role="status"><span class="sr-only">Loading...</span></div>'
        });
        break;
      }
    }
  }

  init() {
    if(this.imagens){
      let _htmlImagens = '';
      for(var i=0;i<this.imagens.length;i++){
        let newClass = '';
        if(!this.SITE.mostraCorProdutoIndisponivel){
          newClass = this.imagens[i].estoque ? '' : 'nostock';
        }
        _htmlImagens +=  `
        <div>
        <div class="miniatura ${newClass}" data-cor="${this.imagens[i].cor}">
            <a href="javascript:void(0);" data-cor="${this.imagens[i].cor}">
                <img src="${this.imagens[i].src}" class="img-fluid" data-cor="${this.imagens[i].cor}"/>
                <div class="text-center" style="font-size: 0.6rem;" data-cor="${this.imagens[i].cor}">${this.imagens[i].descricao}</div>
            </a>
        </div>
        </div>`;
      }
      $('#listaImagens').html(_htmlImagens);
      if(this.imagens.length > 4){
        $('#listaImagens').slick({
          slidesToShow: 4,
          slidesToScroll: 4,
          vertical:true,
          infinite: false,
          dots: true,
          autoplay: false,
          arrows: true
        });
      }
      $(function(){
        var zoomDefault = new ch.Zoom(ch('#chicoZoom')[0], {
          waiting: '<div class="spinner-border text-primary" role="status"><span class="sr-only">Loading...</span></div>'
        });
      });
    }    
  }

  ngOnDestroy() {
    if($('.ch-popover.ch-zoom'))
      $('.ch-popover.ch-zoom').remove();
  }

}