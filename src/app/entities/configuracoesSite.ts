export interface ConfiguracoesSite {

    //////////////////////////////////////////////
    //Sistema
    //////////////////////////////////////////////
    mensagemLogin?: string;
    labelCliente?: string;
    labelFilial?: string;
    labelTabela?: string;
    labelPedidoTipo?: string;
    identificacaoCliente?: string;
    tipoPoliticaComercial?: number;
    tabelaPadrao?: number;
    mostraProdutoSemEstoque?: boolean;
    mostraProdutoSemPreco?: boolean;
    mostraPrecoPedidoSelecionado?: boolean;
    mostraPrecoLoginAtivo?: boolean;
    mostraCorProdutoIndisponivel?: boolean;
    mostraEstoqueDigitacao?: boolean;
    appendHeadAfterLogin?: string;
    validaEstoqueDigitacao?: boolean;
    quantidadeMaximaGrade?: number;
    quantidadeMaximaDisponivelGrade?: number;
    mostraSomaCaracteristicaCatalogo?: boolean;
    mostraCopyright?: boolean;
    tempoLinkShare?: number;
    mostraPrecoLinkShare?: boolean;
    carrinhoCodigoBarras?: boolean;
    menu?: any;
    catalogo?: any;
    catalogoInclusivo?: boolean;
    mostraDataEntrega?: boolean;
    dataEntregaHorarioLimite?: number;
    dataEntregaDiasDesabilitados?: string;
    dataEntregaCarenciaPrazo?: number;
    cliente?: any;
    tabelaSugerido?: number;
    mostraDisponivelCatalogo?: boolean;
    precoDivergenteTabelaMin?: number;
    precoDivergenteTabelaIdeal?: number;
    salvaCheckout?: boolean;
    infoCabecalhoReport?: string;
    valorMinimoPedido?: number;
    painelSemLoginAtivo?: boolean;
    menssagemAposCadastro?: string;
    menssagemQuantoFaltaFreteGratis?: string;

    //////////////////////////////////////////////
    //Email
    //////////////////////////////////////////////
    emailHost?: string;
    emailUser?: string;
    emailPass?: string;
    emailFrom?: string;
    emailLink?: string;
    emailPort?: number;
    emailSmtpAuth?: boolean;
    emailTlsAuth?: boolean;

    //////////////////////////////////////////////
    //Metatags
    //////////////////////////////////////////////
    title?: string;
    metatagDescription?: string;
    metatagAbstract?: string;

    //////////////////////////////////////////////
    //Tema
    //////////////////////////////////////////////
    theme?: string;
    font?: string;
    fontSize?: number;
    borderRadius?: number;
    iconCart?: string;
    iconSearch?: string;

    //////////////////////////////////////////////
    //Components
    //////////////////////////////////////////////
    logo?: string;
    isSliderSuperior?: boolean;
    intervalSliderSuperior?: number;
    fontSizeSliderSuperior?: number;
    backgroundColorSliderSuperior?: string;
    sliderSuperior?: any[];
    fadeSliderPrincipal?: boolean;
    intervalSliderPrincipal?: number;
    ballIndicatorSliderPrincipal?: boolean;
    mousePauseSliderPrincipal?: boolean;
    sliderPrincipal?: any[];
    titleSliderProdutos?: string;
    dotsSliderProdutos?: boolean;
    infiniteSliderProdutos?: boolean;
    intervalSliderProdutos?: number;
    infoPage?: InfoPage[];

    //////////////////////////////////////////////
    //Midias Sociais
    //////////////////////////////////////////////
    midiasSociais?: any;

    //////////////////////////////////////////////
    //Paginas Institucionais
    //////////////////////////////////////////////
    institucionalTitle1?: string;
    institucionalTitle2?: string;

    //////////////////////////////////////////////
    //Onde estamos
    //////////////////////////////////////////////
    ondeEstamos?: any;

    //////////////////////////////////////////////
    //Produto
    //////////////////////////////////////////////
    produtoStyle?: string;
    mostraImpostoDetalhado?: boolean;
    mostraImpressaoGradeDetalhada?: boolean;

    // Newsletter
    mensagemNewsletter?: string;
    newsletterActive?: boolean;
}


export interface InfoPage {
    menuPrincipal?: string;
    label?: string;
    pageId?: number;
    html?: string;
}
