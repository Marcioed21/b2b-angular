export interface OrderClient {
	id?: number;
	idEnderecoErp?: number;
	cliente: any;
	quantidade: number;
	subtotal: number;
	impostos: number;
	acrescimo: number;
	acrescimoPercent: number;
	desconto: number;
	descontoPercent: number;
	total: number;
	idErpCompra?: number;
	idErpVenda?: number;
	aprovado?: any;
}