// Login simples 100% frontend
const userAdmin = "admin";
const passAdmin = "1234";

// Login
function login() {
    const u = document.getElementById("user").value;
    const p = document.getElementById("pass").value;

    if (u === userAdmin && p === passAdmin) {
        localStorage.setItem("logado", "sim");
        window.location.href = "dashboard.html";
    } else {
        alert("Usuário ou senha incorretos");
    }
}

// Logout
function logout() {
    localStorage.removeItem("logado");
    window.location.href = "index.html";
}

// Proteção do painel
if (location.pathname.includes("dashboard.html")) {
    if (localStorage.getItem("logado") !== "sim") {
        window.location.href = "index.html";
    }
}

// Exportar JSON
function exportarJSON() {
    const lista = localStorage.getItem("funcionarios") || "[]";
    const blob = new Blob([lista], { type: "application/json" });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "funcionarios.json";
    link.click();
}