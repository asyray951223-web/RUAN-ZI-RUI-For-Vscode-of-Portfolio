(function () {
  "use strict";

  var form = document.getElementById("contact-form");
  if (!form) return;

  var notice = form.querySelector(".contact-form__notice");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    notice.hidden = false;
    form.reset();
  });
})();
