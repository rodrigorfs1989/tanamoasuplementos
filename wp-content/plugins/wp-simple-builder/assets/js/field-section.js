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

        // Aux Title
        $('.aux-title', $field).keypress(function () {

            var current = $(this);

            setTimeout(function () {

                var box = current.closest('.acf-fields').prev().prev('.acf-fc-layout-handle');
                box.find('.sub-title').remove();
                box.append('<span class="sub-title">' + current.val() + '</span>');

            }, 1000);
        });

        // Show/Hide
        $('.toggle-height', $field).on('change', function () {
            $('.-toggle-row-position').toggleClass('hide');
        });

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

        /**
         * Image
         */

        // Add
        $('.acf-image-uploader [data-name="add"]', $field).on('click', function (event) {

            event.preventDefault();

            var current = $(this);

            var frame,
                    meta_box = current.parents('.acf-image-uploader'),
                    img_preview = meta_box.find('[data-name="image"]', $field),
                    img_input = meta_box.find('.wpsb-acf-input-image', $field);

            // If the media frame already exists, reopen it.
            if (frame) {
                frame.open();
                return;
            }

            // Create a new media frame
            frame = wp.media({
                title: acf.__('Select Image'),
                multiple: false,
                library: {type: 'image'},
            });

            // When an image is selected in the media frame...
            frame.on('select', function () {

                // Get media attachment details from the frame state
                var attachment = frame.state().get('selection').first().toJSON();

                // Send the attachment URL to our custom image input field.
                img_preview.attr("src", attachment.url);

                // Send the attachment id to our hidden input
                img_input.val(attachment.id);

                // Hide the add image link
                meta_box.addClass('has-value');
            });

            // Finally, open the modal on click
            frame.open();

        });

        // Remove
        $('.acf-image-uploader [data-name="remove"]', $field).on('click', function (event) {

            event.preventDefault();

            var current = $(this);

            var meta_box = current.parents('.acf-image-uploader'),
                    img_preview = meta_box.find('[data-name="image"]', $field),
                    img_input = meta_box.find('.wpsb-acf-input-image', $field);

            // Clear out the preview image
            img_preview.attr("src", '');

            // Un-hide the add image link
            meta_box.removeClass('has-value');

            // Delete the image id from the hidden input
            img_input.val('');
        });

        // Edit
        $('.acf-image-uploader [data-name="edit"]', $field).on('click', function (event) {

            event.preventDefault();

            var current = $(this);

            var frame,
                    meta_box = current.parents('.acf-image-uploader'),
                    img_input = meta_box.find('.wpsb-acf-input-image', $field);

            frame = acf.newMediaPopup({
                mode: 'edit',
                title: acf.__('Edit Image'),
                button: acf.__('Edit Image'),
                attachment: img_input.val(),
                field: $(this).get('key'),
            });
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

        acf.add_action('ready_field/type=wpsb_section', initialize_field);
        acf.add_action('append_field/type=wpsb_section', initialize_field);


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
            $(postbox).find('.field[data-field_type="wpsb_section"]').each(function () {

                // initialize
                initialize_field($(this));

            });

        });

    }

})(jQuery);
