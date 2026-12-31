let servers = JSON.parse(localStorage.getItem("xyrelo_servers")) || [];

function saveServers() {
localStorage.setItem("xyrelo_servers", JSON.stringify(servers));
}

function renderServers() {
const container = document.getElementById("serverList");
if (!container) return;

container.innerHTML = "";

servers.forEach((server, index) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
        <h3>${server.name}</h3>
        <p class="version">Minecraft Bedrock ${server.version}</p>
        <p>Estado: <span class="status">${server.status}</span></p>
        <button class="start" onclick="startServer(${index})">▶ INICIAR</button>
        <button class="stop" onclick="stopServer(${index})">■ DETENER</button>
        <button class="stop" onclick="deleteServer(${index})">ELIMINAR</button>
    `;

    container.appendChild(card);
});

}

function createServer() {
const name = prompt("Nombre de tu servidor:");
if (!name || !name.trim()) return;

servers.push({
    name: name.trim(),
    version: "26.71.1",
    status: "DETENIDO"
});

saveServers();
renderServers();
alert("Servidor añadido a Xyrelo-Cloud.");

}

function startServer(index) {
if (typeof index !== "number") {
alert("Este panel todavía no está conectado a un hosting real.");
return;
}

alert("Para iniciar este servidor necesitamos conectar el hosting real.");

}

function stopServer(index) {
if (typeof index !== "number") {
alert("Este panel todavía no está conectado a un hosting real.");
return;
}

alert("El servidor todavía no está conectado a un hosting real.");

}

function deleteServer(index) {
if (!confirm("¿Eliminar este servidor del panel?")) return;

servers.splice(index, 1);
saveServers();
renderServers();

}

function openConsole() {
alert("Consola próximamente.");
}

function openPlayers() {
alert("Administración de jugadores próximamente.");
}

function openSettings() {
alert("Configuración próximamente.");
}

function openWorlds() {
alert("Administración de mundos próximamente.");
}

document.addEventListener("DOMContentLoaded", renderServers);
