// Abrir câmera
navigator.mediaDevices.getUserMedia({ video: true })
.then(stream => {
    document.getElementById("camera").srcObject = stream;
});

let fotoBase64 = "";

// Tirar foto
function tirarFoto() {
    const video = document.getElementById("camera");
    const canvas = document.getElementById("foto");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    fotoBase64 = canvas.toDataURL("image/png");
    alert("Foto capturada");
}

// Salvar funcionário
function salvarFuncionario() {
    const funcionario = {
        nome: document.getElementById("nome").value,
        cpf: document.getElementById("cpf").value,
        idade: document.getElementById("idade").value,
        cargo: document.getElementById("cargo").value,
        biometria: fotoBase64
    };

    if (!fotoBase64) {
        alert("Capture a biometria antes");
        return;
    }

    let lista = JSON.parse(localStorage.getItem("funcionarios") || "[]");
    lista.push(funcionario);

    localStorage.setItem("funcionarios", JSON.stringify(lista));

    alert("Funcionário salvo");
    mostrarLista();
}

// Mostrar lista
function mostrarLista() {
    const listaArea = document.getElementById("lista");
    const lista = JSON.parse(localStorage.getItem("funcionarios") || "[]");

    listaArea.innerHTML = "";

    lista.forEach(f => {
        listaArea.innerHTML += `
            <div style="margin-bottom:20px;">
                <strong>${f.nome}</strong><br>
                CPF: ${f.cpf}<br>
                Cargo: ${f.cargo}<br>
                <img src="${f.biometria}" width="150">
            </div>
        `;
    });
}

mostrarLista();

// Buscar por CPF
function buscarCPF() {
    const cpf = document.getElementById("buscarCpf").value;
    const lista = JSON.parse(localStorage.getItem("funcionarios") || "[]");

    const r = lista.find(f => f.cpf === cpf);

    const div = document.getElementById("resultadoBusca");

    if (!r) {
        div.innerHTML = "Funcionário não encontrado";
        return;
    }

    div.innerHTML = `
        <strong>${r.nome}</strong><br>
        ${r.cpf}<br>
        ${r.cargo}<br>
        <img src="${r.biometria}" width="150">
    `;
}