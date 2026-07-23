export interface Product {
    id?: number;
    referencia?: string;
    descricao?: string;
    ativo?: boolean;
    observacoes?: string;
    observacoesSite?: string;
    grade?: number;
    caracteristicas?: any;
    tamanhos?: any[];
    estampas?: any[];
    cores?: any[];
    vitrines?: any[];
    especificacoes?: any[];
    imagens?: any[];
    estoques?: any[];
    precos?: any[];
    tabelasPrecos?: any;
    impostos?: any[];
    fichaTecnica?: any[];
    quantidadeMaximaDisponivelGrade?: number;
    precoPromocional?: number;
    imagem?: string;
    preco?: number;
}
