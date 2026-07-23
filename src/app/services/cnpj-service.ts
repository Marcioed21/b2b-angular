import { Injectable } from '@angular/core';
import { HttpService } from './http-service';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { Configuracoes } from '../entities/configuracoes';

@Injectable({
    providedIn: "root"
})
export class CnpjService extends HttpService {

    constructor(public router: Router,
        public http: HttpClient,
        public toastService: ToastrService) {
        super(http, toastService);
    }

    getCnpjAPIAgilb2b(cnpj: string, callback) {
        cnpj = cnpj.replace(/\./g, '').replace('/', '').replace('-', '');
        this.showLoading();
        let url = Configuracoes.API_FRETE + "/cnpjapi?cnpj=" + encodeURIComponent(cnpj);
        let headers = new HttpHeaders({
            "Content-Type": "application/json",
            "Authorization": "Bearer " + Configuracoes.APIKEY_FRETE
        });
        this.http.get(url, { headers: headers })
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
