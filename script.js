
$(document).ready(function () {

    // 1. ANIMACION INICIAL
    $(".contenido").hide();
    $(".contenido").fadeIn(1000);

    // 2. NAVEGACION ENTRE SECCIONES
    $(".menu-link").click(function (e) {
        e.preventDefault();

        let destino = $(this).attr("href");

        $(".menu-link").removeClass("activo");
        $(this).addClass("activo");

        $(".seccion").hide();
        $(destino).fadeIn(600);

        $("html, body").animate({
            scrollTop: 0
        }, 400);
    });

    // 3. EFECTO HOVER EN TARJETAS
    $(".tarjeta").hover(
        function () {
            $(this).css("border-left", "5px solid #2f80ed");
        },
        function () {
            $(this).css("border-left", "none");
        }
    );

    // 4. EVENTO CLICK EN TARJETAS
    $(".tarjeta").click(function () {
        let titulo = $(this).find("h3").text();
        let valor = $(this).find("h2").text();

        alert("Indicador: " + titulo +
              "\nValor: " + valor);
    });

    // 5. BUSCADOR EN TABLAS
    let buscador = $("<input>", {
        type: "text",
        id: "buscador",
        placeholder: "Buscar información..."
    });

    buscador.css({
        width: "100%",
        padding: "12px",
        margin: "15px 0",
        border: "1px solid #dce3ed",
        borderRadius: "8px",
        fontSize: "14px"
    });

    $(".panel:has(table)").each(function () {
        $(this).prepend(buscador.clone());
    });

    // 6. EVENTO KEYUP
    $(".panel:has(table) input").on("keyup", function () {
        let texto = $(this).val().toLowerCase();

        $(this).closest(".panel").find("tbody tr").each(function () {
            let contenido = $(this).text().toLowerCase();
            $(this).toggle(contenido.includes(texto));
        });
    });

    // 7. EVENTO KEYDOWN
    $(document).on("keydown", function (e) {
        if (e.key === "Escape") {
            $(".panel:has(table) input").val("");
            $("table tbody tr").show();
        }
    });

    // 8. EFECTO SLIDETOGGLE
    $(".titulo-seccion").css("cursor", "pointer");

    $(".titulo-seccion").click(function () {
        $(this).next(".panel").slideToggle(400);
    });

    // 9. EFECTO FADEIN EN TARJETAS
    $(".tarjeta").hide();

    $(".tarjeta").each(function (indice) {
        $(this).delay(indice * 150).fadeIn(700);
    });

    // 10. EVENTO HOVER EN TABLAS
    $("table tbody tr").hover(
        function () {
            $(this).css("font-weight", "bold");
        },
        function () {
            $(this).css("font-weight", "normal");
        }
    );

    // 11. MENSAJE DE CONFIRMACION
    console.log("Panel Empresarial funcionando correctamente.");

});
