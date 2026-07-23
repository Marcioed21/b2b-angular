export interface Client {
    id?: number;
    contato?: string;
    tipoDocumento?: string;
    email?: string;
    enderecos?: Address[];
    nascimento?: string;
    nome?: string;
    numDocumento?: string;
    ddd?: string;
    telefone?: string;
    erpId?: string;
    tabela?: number;
    wirecardId?: string;
}
export interface Address {
    id?: number;
    endereco?: string;
    numero?: string;
    cep?: string;
    bairro?: string;
    uf?: string;
    cidade?: any;
    cidadeDescricao?: string;
    contato?: string;
    ddd?: string;
    telefone?: string;
}
