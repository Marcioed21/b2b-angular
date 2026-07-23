import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { ToastrService } from "ngx-toastr";
import { HttpService } from "./http-service";

@Injectable({
    providedIn: "root"
})
export class NewsletterService extends HttpService {

    constructor(
        public http: HttpClient,
        public toastService: ToastrService
    ) {
        super(http, toastService);
    }

    public postNewsletter(nome: string, email: string, callback) {
        super.post("newsletter", { email: email, nome: nome }, callback);
    }
}
