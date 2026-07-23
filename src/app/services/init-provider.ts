import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Configuracoes } from '../entities/configuracoes';
import { Usuario } from '../entities/usuario';
declare var $:any;

@Injectable({
    providedIn: 'root'
})
export class InitProvider {

    public usuario:Usuario;
    public filiais:any = [];
    
    constructor(public http:HttpClient) {}

    async load() {
        return await new Promise((resolve, reject) => {
            this.http.get("appconfig-v2.json")
            .subscribe((config: any) => {
                Configuracoes.patchAppConfig(config);
                resolve( 
                    new Promise((resolve, reject) => {
                        this.http.get(Configuracoes.API + "principal", { headers: this.getHttpOptions() })
                        .subscribe(
                        async (resp: any) => {
                            Configuracoes.SITE = resp.configuracao;
                            this.filiais = resp.filiais.filter(f => f.ativo);
                            if(this.hasToken()){
                                resolve(
                                    new Promise((resolve, reject) => {
                                        this.http.get(Configuracoes.API + "usuario", { headers: this.getHttpOptionsLogin() })
                                        .subscribe(
                                        resp => {
                                            this.usuario = resp as Usuario;
                                            if(Configuracoes.SITE.appendHeadAfterLogin){
                                                $('head').append(Configuracoes.SITE.appendHeadAfterLogin);
                                            }
                                            resolve(true);
                                        },
                                        error => {
                                            window.localStorage.removeItem("token");
                                            window.localStorage.removeItem("tipoUsuario");
                                            window.location.href = '/login';
                                        });
                                    })
                                );
                            }
                            else{
                                resolve(true);
                            }
                        },
                        error => {
                            reject(error);
                        });
                    })
                );
            },
            error => {
                reject(error);
            });
        });
    }

    hasToken() {
        return window.localStorage.getItem('token') != null;
    }

    getToken() {
        return window.localStorage.getItem("token");
    }

    getHttpOptionsLogin(): HttpHeaders {
        let headers = new HttpHeaders({
            "Content-Type": "application/json",
            "Branch": Configuracoes.API_BRANCH
        });
        if (this.hasToken()) {
            headers = headers.set("Authorization", "Bearer " + this.getToken());
        }
        return headers;
    }

    getHttpOptions(): HttpHeaders {
        let headers = new HttpHeaders({
            "Content-Type": "application/json",
            "Branch": Configuracoes.API_BRANCH
        });
        return headers;
    }

}
