
function daftar() {
    let user = username.value;
    let pass = password.value;

    localStorage.setItem("username", user);
    localStorage.setItem("password", pass);

    pesan.innerHTML = "Pendaftaran berhasil!";
}

function login() {
    let user = username.value;
    let pass = password.value;

    if (
        user === localStorage.getItem("username") &&
        pass === localStorage.getItem("password")
    ) {
        loginBox.style.display = "none";
        home.style.display = "block";
        welcome.innerHTML = "Selamat Datang " + user;
    } else {
        pesan.innerHTML = "Username atau Password salah!";
    }
}

function logout() {
    home.style.display = "none";
    loginBox.style.display = "block";
}
