/**
 * File customizer.js.
 *
 * Theme Customizer enhancements for a better user experience.
 *
 * Contains handlers to make Theme Customizer preview reload changes asynchronously.
 */

(function ($) {

    /**
     * LOGOTIPO
     */
    wp.customize('wwp-logo_size', function (value) {
        value.bind(function (to) {

            if (to < 30 || to > 120) {
                return;
            }

            to = parseInt(to);
            if ($(window).width() <= 768) {
                to = to * 0.7;
            }

            var $brand = $('.navbar-default .navbar-brand');

            $brand.css('height', to);

            $('.navbar-default .navbar-nav > li > a').css('line-height', (to + (2 * parseInt($brand.css('margin-top'))) - 3) + "px");
        });
    });

    wp.customize('wwp-logo_margin', function (value) {
        value.bind(function (to) {

            if (to < 0 || to > 50) {
                return;
            }

            to = parseInt(to);

            $('.navbar-default .navbar-brand').css('margin-top', to);
            $('.navbar-default .navbar-brand').css('margin-bottom', to);

            var $brand = $('.navbar-default .navbar-brand');

            $('.navbar-default .navbar-nav > li > a').css('line-height', (parseInt($brand.css('height')) + (2 * to) - 3) + "px");
        });
    });

    /**
     * GENERAL
     */

    // Buttons
    wp.customize('wwp-btn_radius', function (value) {
        value.bind(function (to) {
            $('.btn-pattern, .form-data > .group > .submit, input[type="submit"]').css('border-radius', to + "px");
        });
    });

    /**
     * TYPOGRAPHY
     */
    wp.customize('wwp-typo_main_css', function (value) {
        value.bind(function (to) {

            if (to.length === 0) {
                to = 'font-family: "Poppins", Helvetica, Arial, sans-serif;';
            }

            $("body, .footer-main .widget_nav_menu a").attr('style', to);
        });
    });

    wp.customize('wwp-typo_main_size', function (value) {
        value.bind(function (to) {
            $("body").css('font-size', to + "px");
        });
    });

    wp.customize('wwp-typo_title_css', function (value) {
        value.bind(function (to) {

            if (to.length === 0) {
                to = 'font-family: "Poppins", Helvetica, Arial, sans-serif;';
            }

            $("h1, h2, h3, h4, h5, h6").attr('style', to);
        });
    });

    wp.customize('wwp-typo_title_size', function (value) {
        value.bind(function (to) {
            $("h1").css('font-size', to + "px");
        });
    });

    wp.customize('wwp-typo_con_size', function (value) {
        value.bind(function (to) {
            $(".wwp-formart_post").css('font-size', to + "px");
        });
    });

    wp.customize('wwp-typo_con_tit_mt', function (value) {
        value.bind(function (to) {
            $(".wwp-formart_post h1, .wwp-formart_post h2, .wwp-formart_post h3, .wwp-formart_post h4, .wwp-formart_post h5, .wwp-formart_post h6").css('margin-top', to + "px");
        });
    });

    wp.customize('wwp-typo_con_tit_mb', function (value) {
        value.bind(function (to) {
            $(".wwp-formart_post h1, .wwp-formart_post h2, .wwp-formart_post h3, .wwp-formart_post h4, .wwp-formart_post h5, .wwp-formart_post h6").css('margin-bottom', to + "px");
        });
    });

    wp.customize('wwp-typo_con_tit_lh', function (value) {
        value.bind(function (to) {
            $(".wwp-formart_post h1, .wwp-formart_post h2, .wwp-formart_post h3, .wwp-formart_post h4, .wwp-formart_post h5, .wwp-formart_post h6").css('line-height', to);
        });
    });

    wp.customize('wwp-typo_con_ele_mg', function (value) {
        value.bind(function (to) {
            $(".wwp-formart_post p, .wwp-formart_post ul, .wwp-formart_post ol, .wwp-formart_post blockquote, .wwp-formart_post .wp-block-embed").css('margin', to + "px" + " 0");
            $(".wwp-formart_post .capture-block").css('margin', to + "px" + " 0");
        });
    });

    wp.customize('wwp-typo_con_ele_lh', function (value) {
        value.bind(function (to) {
            $(".wwp-formart_post p, .wwp-formart_post ul, .wwp-formart_post ol, .wwp-formart_post blockquote, .wwp-formart_post .wp-block-embed").css('line-height', to);
            $(".wwp-formart_post li").css('line-height', to);
        });
    });

    /**
     * HEADER
     */

    // Warning
    wp.customize('wwp-color_wngtop-text', function (value) {
        value.bind(function (to) {
            $('.block-warning').css('color', to);
        });
    });

    wp.customize('wwp-color_wngtop-btnbg', function (value) {
        value.bind(function (to) {
            $('.block-warning > .btnaction').css('background-color', to);
        });
    });

    wp.customize('wwp-color_wngtop-btntext', function (value) {
        value.bind(function (to) {
            $('.block-warning > .btnaction').css('color', to);
        });
    });

    // Menu
    wp.customize('wwp-color_menubg', function (value) {
        value.bind(function (to) {
            $('.navbar').css('background-color', to);
            $('.dropdown-menu').css('background-color', to);
        });
    });

    /**
     * CAPTURES
     */

    // Colors
    wp.customize('wwp-color_captures-text1', function (value) {
        value.bind(function (to) {
            
            $('.capture-block > .primary, .aside-item.-capture .title, .scroll-top, .page-header .conversion-block').css('color', to);
        });
    });

    wp.customize('wwp-color_captures-icon', function (value) {
        value.bind(function (to) {
            $('.capture-block > .primary .iconfont').css('color', to);
            $('.conversion-block > .block-visual > .iconfont').css('color', to);
        });
    });

    wp.customize('wwp-color_captures-text2', function (value) {
        value.bind(function (to) {
            $('.capture-block > .secondary, .aside-item.-capture > .content > .form-data').css('color', to);
        });
    });

    wp.customize('wwp-color_captures-btnbg', function (value) {
        value.bind(function (to) {
            $('.form-data > .group > .submit.-hot').css('background-color', to);
        });
    });

    wp.customize('wwp-color_captures-btntext', function (value) {
        value.bind(function (to) {
            $('.form-data > .group > .submit.-hot, .form-data > .group > .submit.-hot i').css('color', to);
        });
    });

    /**
     * SIDEBAR
     */

    // Colors
    wp.customize('wwp-color_sidebar-titlecolor', function (value) {
        value.bind(function (to) {
            $('.aside-item .title').css('color', to);
        });
    });

    // Position
    wp.customize('wwp-sidebar_position', function (value) {
        value.bind(function (to) {

            if ('left' === to) {
                $('#sidebar-main').removeClass();
                $('#content-main').removeClass();

                $('#sidebar-main').addClass('col-md-3 col-md-pull-9');
                $('#content-main').addClass('wolfwp-sidebar-active col-md-9 col-md-push-3');
            } else {
                $('#sidebar-main').removeClass();
                $('#content-main').removeClass();

                $('#sidebar-main').addClass('col-md-3');
                $('#content-main').addClass('wolfwp-sidebar-active col-md-9');
            }
        });
    });

    // Widgets
    wp.customize('wwp-sidebar_wgt_link_style', function (value) {
        value.bind(function (to) {
            $('#sidebar-main .aside-item.-link').removeClass('-d3');
            $('#sidebar-main .aside-item.-link').addClass(to);
        });
    });

    /**
     * PAGES
     */

    // HEADER
    wp.customize('wwp-page_header_bgimage', function (value) {
        value.bind(function (to) {
            $('.page-header').css('background-image', 'url( ' + to + ')');
        });
    });

    wp.customize('wwp-page_header_overcol', function (value) {
        value.bind(function (to) {
            $('.page-header > .overlay').css('background-color', to);
        });
    });

    wp.customize('wwp-page_header_overopa', function (value) {
        value.bind(function (to) {
            $('.page-header > .overlay').css('opacity', to);
        });
    });

    wp.customize('wwp-page_header_overbm', function (value) {
        value.bind(function (to) {
            $('.page-header > .overlay').css('mix-blend-mode', to);
        });
    });

    // Info Box
    wp.customize('wwp-color_ib_bag_bg', function (value) {
        value.bind(function (to) {
            $('.list-posts.-infobox > .post-item .badge').css('background-color', to);
        });
    });
    
    wp.customize('wwp-color_ib_bag_text', function (value) {
        value.bind(function (to) {
            $('.list-posts.-infobox > .post-item .badge').css('color', to);
        });
    });

    /**
     * FOOTER
     */

    // Colors
    wp.customize('wwp-color_footerbg', function (value) {
        value.bind(function (to) {
            $('.footer-main').css('background-color', to);
        });
    });

    wp.customize('wwp-color_footertext', function (value) {
        value.bind(function (to) {
            $('.footer-main, .footer-main > .primary ul li a, .footer-main > .secondary a').css('color', to);
        });
    });

    wp.customize('wwp-color_footer-formbg', function (value) {
        value.bind(function (to) {
            $('.footer-main form input, .footer-main form textarea, .footer-main form select').css('background-color', to);
        });
    });

    wp.customize('wwp-footer_wgs-jty', function (value) {
        value.bind(function (to) {
            $('.footer-main > .primary > .container > .flex').css('justify-content', to);
        });
    });

    // Copyright
    wp.customize('wwp-footer_copyicon_color', function (value) {
        value.bind(function (to) {
            $('.footer-main > .secondary > .copyright > i').css('color', to);
        });
    });

    wp.customize('wwp-footer_copyicon_eff', function (value) {
        value.bind(function (to) {
            $('.footer-main > .secondary > .copyright > i').removeClass('-pulse');
            $('.footer-main > .secondary > .copyright > i').removeClass('-spin');

            $('.footer-main > .secondary > .copyright > i').addClass(to);
        });
    });

    wp.customize('wwp-footer_copyright_link', function (value) {
        value.bind(function (to) {
            $('.footer-main > .secondary > .copyright > a').attr('href', to);
        });
    });

})(jQuery);
