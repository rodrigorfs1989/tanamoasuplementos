(function ($) {

    /**
     *  initialize_field
     *
     *  This function will initialize the $field.
     *
     *  @date	30/11/17
     *  @since	5.6.5
     *
     *  @param	n/a
     *  @return	n/a
     */

    function initialize_field($field) {

        // Show/Hide
        $('.toggle-size', $field).on('change', function () {

            var current = $(this);

            var box = current.closest('.wpsb-acf-input-row').next();
            var toggle = box.find('.-toggle-custom_size');
            var input = box.find('input');

            if (this.value !== 'custom') {

                toggle.addClass('hide');
                input.attr("required", false);

            } else {

                toggle.removeClass('hide');
                input.attr("required", true);
            }
        });

        /*$('.toggle-border_type', $field).on('change', function () {
         
         if (this.value === 'none') {
         $('.-toggle-border_color').addClass('hide');
         } else {
         $('.-toggle-border_color').removeClass('hide');
         }
         });*/

        // Accordion
        $('.wpsb-acf-input-row.-toggle-action', $field).on('click', function () {
            var hidden = $(this).next('.panel-hidden');

            hidden.stop().slideToggle();
            $(this).toggleClass('-active');
        });

        // Color Picker
        var color_picker = $('.wpsb-acf-input-color', $field);

        color_picker.wpColorPicker({
            defaultColor: false,
            palettes: true,
            hide: true
        });

    }


    if (typeof acf.add_action !== 'undefined') {

        /*
         *  ready & append (ACF5)
         *
         *  These two events are called when a field element is ready for initizliation.
         *  - ready: on page load similar to $(document).ready()
         *  - append: on new DOM elements appended via repeater field or other AJAX calls
         *
         *  @param	n/a
         *  @return	n/a
         */

        acf.add_action('ready_field/type=wpsb_element_image', initialize_field);
        acf.add_action('append_field/type=wpsb_element_image', initialize_field);


    } else {

        /*
         *  acf/setup_fields (ACF4)
         *
         *  These single event is called when a field element is ready for initizliation.
         *
         *  @param	event		an event object. This can be ignored
         *  @param	element		An element which contains the new HTML
         *  @return	n/a
         */

        $(document).on('acf/setup_fields', function (e, postbox) {

            // find all relevant fields
            $(postbox).find('.field[data-field_type="wpsb_element_image"]').each(function () {

                // initialize
                initialize_field($(this));

            });

        });

    }

})(jQuery);
