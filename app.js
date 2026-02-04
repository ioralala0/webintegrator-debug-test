$(window).on("resize", function () {
  if ($(window).width() < 480) {
    $(".btn").click(function () {
      $(".panel").toggle();
    });
  }
});
