import { ConfiguracoesMisc } from './configuracoesMisc';
import { ConfiguracoesSite } from './configuracoesSite';

export interface Theme {
    id: string;
    color: string;
}

export class Configuracoes {
    public static NAME: string;
    public static API: string;
    public static API_FRETE: string;
    public static API_IMAGENS: string;
    public static API_BRANCH: string;
    public static APIKEY_FRETE: string;
    public static gtagId: string;
    public static SITE: ConfiguracoesSite;
    public static MISC: ConfiguracoesMisc = {};
    public static modoVisualizacaoCatalogo: string;

    public static themes: Theme[] = [
        { id: 'blush', color: '#b94b70' },
        { id: 'chambray', color: '#396387' },
        { id: 'matterhorn', color: '#4C3C42' },
        { id: 'tobaccobrown', color: '#735641' },
        { id: 'stilleto', color: '#97353A' },
        { id: 'bazaar', color: '#917A81' },
        { id: 'scarlate', color: '#8b0d13' },
        { id: 'william', color: '#3C6167' },
        { id: 'bastille', color: '#292530' }
    ];

    public static patchAppConfig(c: any) {
        this.NAME = c.NAME;
        this.API = c.API;
        this.API_IMAGENS = c.API_IMAGENS;
        this.API_BRANCH = c.API_BRANCH;
        this.modoVisualizacaoCatalogo = c.modoVisualizacaoCatalogo ? c.modoVisualizacaoCatalogo : "4x4";
        if (c.APIKEY_FRETE) {
            this.APIKEY_FRETE = c.APIKEY_FRETE;
        }
        if (c.API_FRETE) {
            this.API_FRETE = c.API_FRETE;
        } else {
            this.API_FRETE = 'https://' + c.NAME + '.agilb2b.com.br';
        }
        if (c.gtagId) {
            this.gtagId = c.gtagId;
        }
        if (c.miscCadCliNoAutEndereco) {
            this.MISC.miscCadCliNoAutEndereco = c.miscCadCliNoAutEndereco;
        }
        if (c.registroLogin) {
            this.MISC.registroLogin = c.registroLogin;
        }
        if (c.footer) {
            this.MISC.footerProps = c.footer;
        }
    }
}
