jQuery(document).ready(function ($) {
    var html = '';

    html += '<div class="wwp-acf-head">';
    html += '<div class="logo">';
    html += '<img src="' + wolfwp.WOLFWP_URL + '/assets/imgs/logo-wolf-wp-branco-small.png">';
    html += '</div>';
    html += '<div class="text">';
    html += '<p>Tema WordPress Focado em conversões.</p>';
    html += '</div>';
    html += '</div>';

    $('.acf-postbox').prepend(html);

    // Editor Classic
    $('#page_template').on('change', function () {

        $('.wwp-acf-head').remove();

        setTimeout(function () {
            $('.acf-postbox').prepend(html);
        }, 1500);
    });

    // Editor Gutenberg
    if (window.wp && wp.data && wp.data.select && wp.data.select('core/editor')) {
        var template = null;

        wp.data.subscribe(() => {

            const newTemplate = wp.data.select('core/editor').getEditedPostAttribute('template');

            if (newTemplate && newTemplate !== template) {

                template = newTemplate;

                $('.wwp-acf-head').remove();

                setTimeout(function () {
                    $('.acf-postbox').prepend(html);
                }, 1500);
            }

        });
    }

    $('#acf-field_5b54d6ecea4bf').click(function() {
        if ($(this).is(':checked')) {
            $('.wwp-gdpr-depreciated').remove();
            $(this).parent().after('<div class="wwp-gdpr-depreciated">Esse recurso da Lei GDPR configurado pelo o Wolf WP foi desativado. Ele deve ser substituído por um Plugin Premium que você pode obter de forma Grátis. <a href="https://www.francuelsoares.com.br/wolfwp-gdpr" target="_blank">Confira aqui.</a></div>');
        }else{
            $('.wwp-gdpr-depreciated').remove();
        }
    });
});