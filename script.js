
function daftar() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    localStorage.setItem("username", user);
    localStorage.setItem("password", pass);

    document.getElementById("pesan").innerHTML =
    "Pendaftaran berhasil!";
}

function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (
        user === localStorage.getItem("username") &&
        pass === localStorage.getItem("password") &&
        user !== ""
    ) {
        document.getElementById("loginBox").style.display = "none";
        document.getElementById("home").style.display = "block";

        document.getElementById("welcome").innerHTML =
        "Selamat Datang, " + user;
    } else {
        document.getElementById("pesan").innerHTML =
        "Username atau password salah!";
    }
}

function logout() {
    document.getElementById("loginBox").style.display = "block";
    document.getElementById("home").style.display = "none";
}
