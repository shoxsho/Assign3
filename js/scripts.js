/* SYNONYM WORD */
$(function () {

    const synonyms = ["Float", "Glide", "Drift", "Hover", "Suspend"];
    let index = 0;

    $("#synonym-word").on("mouseenter", function () {
        const $word = $(this);

        $word.addClass("fade-out");

        setTimeout(() => {
            index = (index + 1) % synonyms.length;
            $word.text(synonyms[index]);
            $word.removeClass("fade-out");
        }, 300);
    });


    /* CENSORED WORDS */
    const sentences = [
        { full: "Nobody likes spoilers.", word: "spoilers" },
        { full: "You can’t catch what you can’t see.", word: "see" },
        { full: "I don't know how to keep secrets, do you?", word: "secrets" },
        { full: "REDACTED gave up all the information.", word: "REDACTED" }
    ];

    let sIndex = 0;

    function renderSentence() {
        const s = sentences[sIndex];
        const html = s.full.replace(
            s.word,
            `<span class="censored-word" data-word="${s.word}">________</span>`
        );
        $("#censored-sentence").html(html);
    }

    $("#next-sentence").on("click", function () {
        sIndex = (sIndex + 1) % sentences.length;
        renderSentence();
    });

    renderSentence();

    $(document).on("mouseenter", ".censored-word", function () {
        const realWord = $(this).data("word");
        $(this).text(realWord).css({
            background: "transparent",
            color: "#6a4df5"
        });
    });

    $(document).on("mouseleave", ".censored-word", function () {
        $(this).text("________").css({
            background: "black",
            color: "black"
        });
    });


    /* WORD STACK */

    $(".word.big").hover(
        function () {
            $(this).css({
                fontSize: "120px", fontWeight: "900"
            });
        },
        function () {
            $(this).css({
                fontSize: "", fontWeight: ""
            });
        }
    );

    $(".word.small").hover(
        function () {
            $(this).css({
                fontSize: "24px", fontWeight: "200", fontStyle: "italic"
            });
        },
        function () {
            $(this).css({
                fontSize: "", fontWeight: "", fontStyle: ""
            });
        }
    );

    $(".word.stretch").hover(
        function () {
            $(this).css({
                transform: "scaleY(0.6)", letterSpacing: "0.3em"
            });
        },
        function () {
            $(this).css({
                transform: "", letterSpacing: ""
            });
        }
    );

    $(".word.heavyhue").hover(
        function () {
            $(this).css({
                fontWeight: "900", color: "#30ffff"
            });
        },
        function () {
            $(this).css({
                fontWeight: "", color: ""
            });
        }
    );


    /* BACKGROUND PREVIEW */
    $(".bg-trigger").on("mouseenter", function () {
        const bg = $(this).data("bg");
        $("body").addClass("dynamic-bg").css("background-image", `url(${bg})`);
    });


    /* LOGO EFFECT */

    $(".hover-logo").hover(
        function () {
            $(this).css({ color: "transparent", "-webkit-text-stroke": "2px #fff" });
        },
        function () {
            $(this).css({ color: "#fff", "-webkit-text-stroke": "0" });
        }
    );

    $(".hover-logo").on("click", function () {
        location.reload();
    });

});
