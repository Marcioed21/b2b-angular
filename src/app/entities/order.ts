import { OrderClient } from './orderClient';
import { OrderItem } from './orderItem';

export interface Order {
	idagil?: number;
	id: number;
	owner: number;
	tipo: any;
	filial: any;
	tabela: any;
	observacao: string;
	observacaoNota?: string;
	status: string;
	formaPagamento?: any;
    itens: OrderItem[];
	clientes: OrderClient[];
	quantidade: number;
	subtotal: number;
	impostos: number;
	acrescimo: number;
	desconto: number;
	total: number;
	versao: number;
	data?: string;
	dataEntrega?: string;
	versaoController?: number;
	salvoCheckout?: boolean;
	precoDivergenteStatus?: number;
	freteRastreios?: any[];
}