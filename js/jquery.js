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

    const gradientColors = [
        'var(--accent)',
        'var(--myGreen)',
        'var(--myOrange)',
        'var(--myYellow)',
        'var(--myPurple)',
        'var(--myBlue)'
    ]

    const MAX_PAIRS = gradientColors.length;

    function shuffle(array) {
        const a = array.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    const shuffled = shuffle(gradientColors);
    const count = Math.min(MAX_PAIRS, shuffled.length);

    const pairs = [];
    for (let i = 0; i < count; i++) {
        pairs.push([shuffled[i], shuffled[(i + 2) % shuffled.length]]);
    }

    $('.gradient').each(function (i) {
        const [innerColor, outerColor] = pairs[i % pairs.length];
        $(this).css({
            '--innerGrad': innerColor,
            '--outerGrad': outerColor
        });
    });

});