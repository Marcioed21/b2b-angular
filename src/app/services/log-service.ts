import { Injectable } from '@angular/core';
import { HttpService } from './http-service';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { Configuracoes } from '../entities/configuracoes';

@Injectable({
    providedIn: "root"
})
export class LogService extends HttpService {

    private url = 'https://logs.agilb2b.com.br/';

    constructor(public router:Router, 
                public http:HttpClient, 
                public toastService:ToastrService) {
        super(http, toastService);
    }

    userLogin(login) {
        let msg = {id: login.id, login:login.login, nome:login.nome, tipo:login.tipo};
        let headers = new HttpHeaders({
            "Content-Type": "application/json",
            "Authorization": "Bearer " + Configuracoes.API_BRANCH
        });
        this.http.post(this.url + 'user-login', msg, { headers: headers }).subscribe();
    }

    orderCreated(id) {
        let msg = {id: id};
        let headers = new HttpHeaders({
            "Content-Type": "application/json",
            "Authorization": "Bearer " + Configuracoes.API_BRANCH
        });
        this.http.post(this.url + 'order-created', msg, { headers: headers }).subscribe();
    }

    orderFinished(id) {
        let msg = {id: id};
        let headers = new HttpHeaders({
            "Content-Type": "application/json",
            "Authorization": "Bearer " + Configuracoes.API_BRANCH
        });
        this.http.post(this.url + 'order-finished', msg, { headers: headers }).subscribe();
    }

}
