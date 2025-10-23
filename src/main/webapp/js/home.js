
$(document).ready(function () {
  const $content = $("#content");

  function renderHome() {
    const user = JSON.parse(sessionStorage.getItem("user")) || {};

    if (!user || !user.id) {
      window.location.href = "login.html";
    }
    console.log("email" + user.role);

    if (user.role && user.role === 'EMPLOYEE') {
      const hash = window.location.hash.replace("#", "");
      if (hash) {
        navigate(hash);
      } else {
        navigate("employeDashboard");
      }
      $("#employee-sidebar").removeClass("hidden");
    }
    else if (user.role && user.role === 'MANAGER') {
      const hash = window.location.hash.replace("#", "");
      if (hash) {
        navigate(hash);
      } else {
        navigate("managerDashboard");
      }
      $("#manager-sidebar").removeClass("hidden");
    }
    else if (user.role && user.role === 'ADMIN') {
      const hash = window.location.hash.replace("#", "");
      if (hash) {
        navigate(hash);
      } else {
        navigate("adminDashboard");
      }
      $("#admin-sidebar").removeClass("hidden");
      console.log("admin");
    }
    $("#mail").text(user.email);
    $("#email").text(user.email);
  }
  $("#admin-sidebar").removeClass("hidden");
  function navigate(path) {
    $.get(path + ".html", function (data) {
      console.log("hello");
      // if(path === "profile"){
      //   import("../js/profile.js").then((module) => {
      //     console.log("profile module loaded");
      //   });
      // }
      $content.html(data);
      window.location.hash = path;
    });
  }

  $("a[data-link]").on("click", function (e) {
    e.preventDefault();
    const path = $(this).attr("href").replace("#", "");
    console.log(path);
    navigate(path);

  });



  $("[data-drawer-toggle]").on("click", function () {
    const target = $(this).attr("data-drawer-target");
    $("#" + target).toggleClass("-translate-x-full");
  });


  $("[data-dropdown-toggle]").on("click", function (e) {
    e.stopPropagation();
    const target = $(this).attr("data-dropdown-toggle");
    $("#" + target).toggleClass("hidden");
  });


  $(document).on("click", function (e) {
    if (!$(e.target).closest("[data-dropdown-toggle], [id^='dropdown-']").length) {
      $("[id^='dropdown-']").addClass("hidden");
    }
  });

  $("#logout").on("click", function (e) {
    e.preventDefault();
    sessionStorage.removeItem("user");
    window.location.href = "login.html";
  });

  //renderHome();
});











