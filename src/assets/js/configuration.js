/*$.fn.datepicker.defaults.showOnFocus = false;
$.fn.datepicker.defaults.autoclose = true;
$.fn.datepicker.defaults.language = "pt-BR";
$.fn.datepicker.dates['pt-BR'] = {
    days: ["Domingo", "Segunda", "Terça-Feira", "Quarta-Feira", "Quinta-Feira", "Sexta-Feira", "Sábado"],
    daysShort: ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"],
    daysMin: ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"],
    months: ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"],
    monthsShort: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"],
    today: "Hoje",
    clear: "Limpar",
    format: "dd/mm/yyyy",
    titleFormat: "MM yyyy",
    weekStart: 0
};*/
//if ('serviceWorker' in navigator) {
//navigator.serviceWorker.register('/assets/js/service-worker.js');
//}

function mask(o, f) {
    v_obj = o
    v_fun = f
    setTimeout("execmask()", 1)
}

function execmask() {
    v_obj.value = v_fun(v_obj.value)
}

function money(v) {
    v = v.replace(/\D/g, "")
    v = v.replace(/[0-9]{12}/, "inválido")
    v = v.replace(/(\d{1})(\d{8})$/, "$1.$2")
    v = v.replace(/(\d{1})(\d{5})$/, "$1.$2")
    v = v.replace(/(\d{1})(\d{1,2})$/, "$1,$2")
    return v;
}

$('body').on('click', '[data-toggle="lightbox"]', function(event) {
    event.preventDefault();
    $(this).ekkoLightbox();
});
$('.panel-collapse').on('show.bs.collapse', function() {
    $(this).siblings('.panel-heading').addClass('active');
});
$('.panel-collapse').on('hide.bs.collapse', function() {
    $(this).siblings('.panel-heading').removeClass('active');
});

var sticky = 28;
window.onscroll = function() { onScroll() };

function onScroll() {
    if (window.pageYOffset >= sticky) {
        $("#gcc-header").addClass("sticky");
    } else {
        $("#gcc-header").removeClass("sticky");
    }
}