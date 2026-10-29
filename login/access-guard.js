if (sessionStorage.getItem("showroomDemoAccess") !== "granted") {
    sessionStorage.setItem("showroomReturnTo", window.location.href);
    window.location.replace(new URL("../login/login.html", window.location.href));
}
