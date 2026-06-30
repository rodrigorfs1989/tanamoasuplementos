/*
    A simple jQuery wolfModal (http://github.com/kylefox/jquery-wolfModal)
    Version 0.9.2
*/

(function (factory) {
  // Making your jQuery plugin work better with npm tools
  // http://blog.npmjs.org/post/112712169830/making-your-jquery-plugin-work-better-with-npm
  if(typeof module === "object" && typeof module.exports === "object") {
    factory(require("jquery"), window, document);
  }
  else {
    factory(jQuery, window, document);
  }
}(function($, window, document, undefined) {

  var wolfModals = [],
      getCurrent = function() {
        return wolfModals.length ? wolfModals[wolfModals.length - 1] : null;
      },
      selectCurrent = function() {
        var i,
            selected = false;
        for (i=wolfModals.length-1; i>=0; i--) {
          if (wolfModals[i].$blocker) {
            wolfModals[i].$blocker.toggleClass('current',!selected).toggleClass('behind',selected);
            selected = true;
          }
        }
      };

  $.wolfModal = function(el, options) {
    var remove, target;
    this.$body = $('body');
    this.options = $.extend({}, $.wolfModal.defaults, options);
    this.options.doFade = !isNaN(parseInt(this.options.fadeDuration, 10));
    this.$blocker = null;
    if (this.options.closeExisting)
      while ($.wolfModal.isActive())
        $.wolfModal.close(); // Close any open wolfModals.
    wolfModals.push(this);
    if (el.is('a')) {
      target = el.attr('href');
      this.anchor = el;
      //Select element by id from href
      if (/^#/.test(target)) {
        this.$elm = $(target);
        if (this.$elm.length !== 1) return null;
        this.$body.append(this.$elm);
        this.open();
      //AJAX
      } else {
        this.$elm = $('<div>');
        this.$body.append(this.$elm);
        remove = function(event, wolfModal) { wolfModal.elm.remove(); };
        this.showSpinner();
        el.trigger($.wolfModal.AJAX_SEND);
        $.get(target).done(function(html) {
          if (!$.wolfModal.isActive()) return;
          el.trigger($.wolfModal.AJAX_SUCCESS);
          var current = getCurrent();
          current.$elm.empty().append(html).on($.wolfModal.CLOSE, remove);
          current.hideSpinner();
          current.open();
          el.trigger($.wolfModal.AJAX_COMPLETE);
        }).fail(function() {
          el.trigger($.wolfModal.AJAX_FAIL);
          var current = getCurrent();
          current.hideSpinner();
          wolfModals.pop(); // remove expected wolfModal from the list
          el.trigger($.wolfModal.AJAX_COMPLETE);
        });
      }
    } else {
      this.$elm = el;
      this.anchor = el;
      this.$body.append(this.$elm);
      this.open();
    }
  };

  $.wolfModal.prototype = {
    constructor: $.wolfModal,

    open: function() {
      var m = this;
      this.block();
      this.anchor.blur();
      if(this.options.doFade) {
        setTimeout(function() {
          m.show();
        }, this.options.fadeDuration * this.options.fadeDelay);
      } else {
        this.show();
      }
      $(document).off('keydown.wolfModal').on('keydown.wolfModal', function(event) {
        var current = getCurrent();
        if (event.which === 27 && current.options.escapeClose) current.close();
      });
      if (this.options.clickClose)
        this.$blocker.click(function(e) {
          if (e.target === this)
            $.wolfModal.close();
        });
    },

    close: function() {
      wolfModals.pop();
      this.unblock();
      this.hide();
      if (!$.wolfModal.isActive())
        $(document).off('keydown.wolfModal');
    },

    block: function() {
      this.$elm.trigger($.wolfModal.BEFORE_BLOCK, [this._ctx()]);
      this.$body.css('overflow','hidden');
      this.$blocker = $('<div class="' + this.options.blockerClass + ' blocker current"></div>').appendTo(this.$body);
      selectCurrent();
      if(this.options.doFade) {
        this.$blocker.css('opacity',0).animate({opacity: 1}, this.options.fadeDuration);
      }
      this.$elm.trigger($.wolfModal.BLOCK, [this._ctx()]);
    },

    unblock: function(now) {
      if (!now && this.options.doFade)
        this.$blocker.fadeOut(this.options.fadeDuration, this.unblock.bind(this,true));
      else {
        this.$blocker.children().appendTo(this.$body);
        this.$blocker.remove();
        this.$blocker = null;
        selectCurrent();
        if (!$.wolfModal.isActive())
          this.$body.css('overflow','');
      }
    },

    show: function() {
      this.$elm.trigger($.wolfModal.BEFORE_OPEN, [this._ctx()]);
      if (this.options.showClose) {
        this.closeButton = $('<a href="#close-wolfModal" rel="wolfModal:close" class="close-wolfModal ' + this.options.closeClass + '">' + this.options.closeText + '</a>');
        this.$elm.append(this.closeButton);
      }
      this.$elm.addClass(this.options.wolfModalClass).appendTo(this.$blocker);
      if(this.options.doFade) {
        this.$elm.css({opacity: 0, display: 'inline-block'}).animate({opacity: 1}, this.options.fadeDuration);
      } else {
        this.$elm.css('display', 'inline-block');
      }
      this.$elm.trigger($.wolfModal.OPEN, [this._ctx()]);
    },

    hide: function() {
      this.$elm.trigger($.wolfModal.BEFORE_CLOSE, [this._ctx()]);
      if (this.closeButton) this.closeButton.remove();
      var _this = this;
      if(this.options.doFade) {
        this.$elm.fadeOut(this.options.fadeDuration, function () {
          _this.$elm.trigger($.wolfModal.AFTER_CLOSE, [_this._ctx()]);
        });
      } else {
        this.$elm.hide(0, function () {
          _this.$elm.trigger($.wolfModal.AFTER_CLOSE, [_this._ctx()]);
        });
      }
      this.$elm.trigger($.wolfModal.CLOSE, [this._ctx()]);
    },

    showSpinner: function() {
      if (!this.options.showSpinner) return;
      this.spinner = this.spinner || $('<div class="' + this.options.wolfModalClass + '-spinner"></div>')
        .append(this.options.spinnerHtml);
      this.$body.append(this.spinner);
      this.spinner.show();
    },

    hideSpinner: function() {
      if (this.spinner) this.spinner.remove();
    },

    //Return context for custom events
    _ctx: function() {
      return { elm: this.$elm, $elm: this.$elm, $blocker: this.$blocker, options: this.options, $anchor: this.anchor };
    }
  };

  $.wolfModal.close = function(event) {
    if (!$.wolfModal.isActive()) return;
    if (event) event.preventDefault();
    var current = getCurrent();
    current.close();
    return current.$elm;
  };

  // Returns if there currently is an active wolfModal
  $.wolfModal.isActive = function () {
    return wolfModals.length > 0;
  };

  $.wolfModal.getCurrent = getCurrent;

  $.wolfModal.defaults = {
    closeExisting: true,
    escapeClose: true,
    clickClose: true,
    closeText: 'Close',
    closeClass: '',
    wolfModalClass: "wolfModal",
    blockerClass: "jquery-wolfModal",
    spinnerHtml: '<div class="rect1"></div><div class="rect2"></div><div class="rect3"></div><div class="rect4"></div>',
    showSpinner: true,
    showClose: true,
    fadeDuration: null,   // Number of milliseconds the fade animation takes.
    fadeDelay: 1.0        // Point during the overlay's fade-in that the wolfModal begins to fade in (.5 = 50%, 1.5 = 150%, etc.)
  };

  // Event constants
  $.wolfModal.BEFORE_BLOCK = 'wolfModal:before-block';
  $.wolfModal.BLOCK = 'wolfModal:block';
  $.wolfModal.BEFORE_OPEN = 'wolfModal:before-open';
  $.wolfModal.OPEN = 'wolfModal:open';
  $.wolfModal.BEFORE_CLOSE = 'wolfModal:before-close';
  $.wolfModal.CLOSE = 'wolfModal:close';
  $.wolfModal.AFTER_CLOSE = 'wolfModal:after-close';
  $.wolfModal.AJAX_SEND = 'wolfModal:ajax:send';
  $.wolfModal.AJAX_SUCCESS = 'wolfModal:ajax:success';
  $.wolfModal.AJAX_FAIL = 'wolfModal:ajax:fail';
  $.wolfModal.AJAX_COMPLETE = 'wolfModal:ajax:complete';

  $.fn.wolfModal = function(options){
    if (this.length === 1) {
      new $.wolfModal(this, options);
    }
    return this;
  };

  // Automatically bind links with rel="wolfModal:close" to, well, close the wolfModal.
  $(document).on('click.wolfModal', 'a[rel~="wolfModal:close"]', $.wolfModal.close);
  $(document).on('click.wolfModal', 'a[rel~="wolfModal:open"]', function(event) {
    event.preventDefault();
    $(this).wolfModal();
  });
}));
