$(document).ready(function(){

    $(".faq-content:first .faq-body").show();
    $(".faq-content:first .arrow").addClass("open");

    $(".faq-title").click(function(){

        let body = $(this).next(".faq-body");
        let arrow =$(this).find(".arrow");

        $(".faq-body").not(body).slideUp();
        $(".arrow").not(arrow).removeClass("open");

        body.slideToggle();
        arrow.toggleClass("open");
    });
});