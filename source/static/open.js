// The /open page: hands a link over to the MyPowerfulNotes app on this device.
// What follows the # in the address stays in the browser; it's never sent to the website.
(function () {
  "use strict";
  var link = document.getElementById("open-link");
  var note = document.getElementById("open-note");
  var rest = window.location.hash.replace(/^#/, "");
  var ok = /^n=[A-Za-z0-9_-]{1,64}&p=[A-Za-z0-9_-]{1,64}(&y=\d{1,5}(\.\d{1,3})?)?$/.test(rest);
  if (!ok) {
    link.style.display = "none";
    note.textContent = "This link doesn't say which page to open. Go back to where you found it and try it again.";
    return;
  }
  var target = "mypowerfulnotes://open?" + rest;
  link.href = target;
  // Try straight away; the button is there for browsers that wait for a tap.
  window.location.href = target;
})();
