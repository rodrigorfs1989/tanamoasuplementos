jQuery(document).ready(function ($) {
    
    var list_posts = $('.list-posts').closest('.wpsb-column-wrap');
    
    if(list_posts.length > 0){
        list_posts.addClass('-posts');
    }

    /**
     * Align Elements
     */
    var formHeadline = $('.wpsb-section .conversion-block.-headline');

    if (formHeadline.length > 0) {


        var column = formHeadline.closest('.wpsb-column');
        var row = column.closest('.wpsb-row');
        var container = row.closest('.wpsb-container');
        var headline = container.closest('.wpsb-section');

        var heigthFormHeadline = formHeadline.outerHeight();

        if (null !== heigthFormHeadline) {

            row.css('z-index', 300);
            row.find('.wpsb-column-wrap').css('padding', 0);

            if ($(window).width() > 480) {

                headline.css('padding-bottom', (heigthFormHeadline / 2));
                headline.next().css('padding-top', (heigthFormHeadline / 2) + 30 + "px");

                container.css('padding-bottom', (heigthFormHeadline / 4));

                row.css('position', 'absolute');
                row.css('top', '100%');
                row.css('margin-top', 0);

            } else {

                headline.css('padding-bottom', 0);
                headline.next().css('padding-top', 30 + "px");

                container.css('padding-bottom', 0);

                row.css('position', 'inherit');
                row.css('margin-top', 30 + "px");
            }
        }

        // Resize
        $(window).resize(function () {

            heigthFormHeadline = formHeadline.outerHeight();

            if (null !== heigthFormHeadline) {
                if ($(window).width() > 480) {

                    headline.css('padding-bottom', (heigthFormHeadline / 2));
                    headline.next().css('padding-top', (heigthFormHeadline / 2) + 30 + "px");

                    container.css('padding-bottom', (heigthFormHeadline / 4));

                    row.css('position', 'absolute');
                    row.css('top', '100%');
                    row.css('margin-top', 0);

                } else {

                    headline.css('padding-bottom', 0);
                    headline.next().css('padding-top', 30 + "px");

                    container.css('padding-bottom', 0);

                    row.css('position', 'inherit');
                    row.css('margin-top', 30 + "px");
                }
            }
        });
    }

});