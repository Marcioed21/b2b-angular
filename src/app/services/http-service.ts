import { HttpClient, HttpHeaders } from '@angular/common/http';
import { finalize } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';
import { Configuracoes } from '../entities/configuracoes';

export class HttpService {

    public loading: boolean = false;
    public toastLoadingId: number;

    public http: HttpClient;
    public toastService: ToastrService;

    constructor(http: HttpClient, toastService: ToastrService) {
        this.http = http;
        this.toastService = toastService;
    }

    postFile(path, form, callback, callbackErro?, messageError?) {
        this.showLoading();
        this.http.post(Configuracoes.API + path, form, { headers: this.getHttpOptionsEmpty() })
            .subscribe(resp => this.callbackSuccess(resp, callback),
                erro => this.callbackErro(erro, callbackErro, messageError));
    }

    post(path, form, callback, callbackErro?, messageError?) {
        this.showLoading();
        this.http.post(Configuracoes.API + path, form, { headers: this.getHttpOptions() })
            .subscribe(resp => this.callbackSuccess(resp, callback),
                erro => this.callbackErro(erro, callbackErro, messageError));
    }

    get(path, callback, callbackErro?, messageError?) {
        this.showLoading();
        this.http.get(Configuracoes.API + path, { headers: this.getHttpOptions() })
            .subscribe(resp => this.callbackSuccess(resp, callback),
                erro => this.callbackErro(erro, callbackErro, messageError));
    }

    getPromise(path) {
        this.showLoading();
        return this.http.get(Configuracoes.API + path, { headers: this.getHttpOptions() })
            .pipe(finalize(() => this.dismissLoading())).toPromise();
    }

    delete(path, callback, callbackErro?, messageError?) {
        this.showLoading();
        this.http.delete(Configuracoes.API + path, { headers: this.getHttpOptions() })
            .subscribe(resp => this.callbackSuccess(resp, callback),
                erro => this.callbackErro(erro, callbackErro, messageError));
    }

    put(path, form, callback, callbackErro?, messageError?) {
        this.showLoading();
        this.http.put(Configuracoes.API + path, form, { headers: this.getHttpOptions() })
            .subscribe(resp => this.callbackSuccess(resp, callback),
                erro => this.callbackErro(erro, callbackErro, messageError));
    }

    callbackSuccess(resp, callback) {
        this.dismissLoading();
        callback(resp);
    }

    callbackErro(error, callback?, message?) {
        this.dismissLoading();

        if (error.status == 403) {
            window.location.href = '/login';
        }

        if (callback) {
            callback(error);
            return;
        }

        let msg = 'Ocorreu um problema';
        if (message)
            msg = message;

        this.toastService.info(msg, '', {
            timeOut: 4000
        });
    }

    getHttpOptions(): HttpHeaders {
        let headers = new HttpHeaders({
            "Content-Type": "application/json",
            "Branch": Configuracoes.API_BRANCH
        });
        if (this.hasToken()) {
            headers = headers.set("Authorization", "Bearer " + this.getToken());
        }
        return headers;
    }

    getHttpOptionsEmpty(): HttpHeaders {
        let headers = new HttpHeaders({
            "Branch": Configuracoes.API_BRANCH
        });
        if (this.hasToken()) {
            headers = headers.set("Authorization", "Bearer " + this.getToken());
        }
        return headers;
    }

    showLoading() {
        this.loading = true;
        this.toastLoadingId = this.toastService.show('<div class="spinner-grow text-primary" role="status"><span class="sr-only">Loading...</span></div>', '', {
            enableHtml: true
        }).toastId;
    }

    dismissLoading() {
        this.loading = false;
        this.toastService.clear(this.toastLoadingId);
    }

    getToken() {
        return window.localStorage.getItem("token");
    }

    hasToken() {
        return window.localStorage.getItem('token') != null;
    }
}
