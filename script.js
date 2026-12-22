$(function () {
  $("#theme").on("click", function () {
    $("body").toggleClass("dark");
    $(this).text($("body").hasClass("dark") ? "Light mode" : "Dark mode");
  });
  $("h2").attr("tabindex", 0).on("click keydown", function (e) {
    if (e.type === "keydown" && e.key !== "Enter") return;
    $(this).toggleClass("closed").next().slideToggle();
  });
  $("#print").on("click", function () { window.print(); });
  $("#form").on("submit", function (e) {
    e.preventDefault();
    const name = $("#name").val().trim();
    const email = $("#email").val().trim();
    const message = $("#message").val().trim();
    let status = "Details look valid. This demo does not send messages.";
    if (!name || !message) status = "Enter your name and a message.";
    else if (!/^\S+@\S+\.\S+$/.test(email)) status = "Enter a valid email address.";
    $("#status").text(status);
  });
});
