jQuery(function ($) {

    const hoverPairs = [];
    for (let i = 1; i <= 8; i++) {
        hoverPairs.push({
            thumbnail: `#thumbnail${i}`,
            project: `#title${i}`
        });
    }

    hoverPairs.forEach(function (pair) {
        $(pair.thumbnail)
            .on('mouseenter', function () {
                $(pair.project).hide();
            })
            .on('mouseleave', function () {
                $(pair.project).show();
            });
    });

    $(".aboutArrow h3, .base2 h1")
        .on("mouseenter", function () {
            $(".statement p").addClass('aboutHover');
            $(".base2 img").addClass('look');
        })
        .on("mouseleave", function () {
            $(".statement p").removeClass('aboutHover');
            $(".base2 img").removeClass('look');
        }
        );

    $(".worksArrow h3, .base2 h1")
        .on("mouseenter", function () {
            $("h2").addClass('look');
        })
        .on("mouseleave", function () {
            $("h2").removeClass('look');
        }
        );

    $("#descriptionArrow h3")
        .on("mouseenter", function () {
            $(".description p").addClass('hoverClass');
        })
        .on("mouseleave", function () {
            $(".description p").removeClass('hoverClass')
        })

    $("#mediaArrow h3")
    .on("mouseenter", function() {
        $(".media div").addClass('mediaHover')
    })
    .on("mouseleave", function() {
        $(".media").removeClass('mediaHover')
    })




});