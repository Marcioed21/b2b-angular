import { Injectable } from '@angular/core';
import { HttpService } from './http-service';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { Order } from '../entities/order';
import { Configuracoes } from '../entities/configuracoes';

@Injectable({
    providedIn: "root"
})
export class FreteService extends HttpService {

    constructor(public router: Router,
        public http: HttpClient,
        public toastService: ToastrService) {
        super(http, toastService);
    }

    getFretesAPIAgilb2b(pedido: Order, criterioVisualizacao, cepDestino, valor, errorFrete, callback) {
        let peso = 0;
        let medidas = '';
        pedido.itens.forEach(i => {
            peso += i.produtoPeso;
            medidas += '[' +
                (i.produtoLargura ? i.produtoLargura : 0) + ',' +
                (i.produtoAltura ? i.produtoAltura : 0) + ',' +
                (i.produtoComprimento ? i.produtoComprimento : 0) +
                '],';
        });
        medidas = medidas.substring(0, medidas.length - 1);
        this.showLoading();
        let url = Configuracoes.API_FRETE + '/freteapi' +
            "?cepDestino=" + cepDestino +
            "&peso=" + peso +
            "&itens=[" + medidas + "]&valor=" + valor +
            "&id=" + pedido.id +
            (criterioVisualizacao !== null ?
                "&canal=" + criterioVisualizacao.canalFrete +
                "&tipoFrete=" + criterioVisualizacao.tipoFiltro : "") +
            "&error=" + (errorFrete ? 'true' : 'false');
        let headers = new HttpHeaders({
            "Content-Type": "application/json",
            "Authorization": "Bearer " + Configuracoes.APIKEY_FRETE
        });
        this.http.post(url, pedido.itens, { headers: headers })
            .subscribe(
                resp => {
                    callback(resp);
                    this.dismissLoading();
                },
                error => {
                    this.dismissLoading();
                }
            );
    }

}
