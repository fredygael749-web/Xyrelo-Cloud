let servers = JSON.parse(localStorage.getItem("xyrelo_servers") || "[]");

function save(){
localStorage.setItem("xyrelo_servers",JSON.stringify(servers));
}

function render(){
const list=document.getElementById("serverList");
list.innerHTML="";

servers.forEach((s,i)=>{
const card=document.createElement("section");
card.className="card";

const name=document.createElement("h3");
name.textContent=s.name;

const version=document.createElement("p");
version.textContent="Bedrock "+s.version;

const status=document.createElement("p");
status.className="status";
status.textContent="Estado: "+s.status;

const start=document.createElement("button");
start.className="start";
start.textContent="INICIAR";
start.onclick=()=>startServer(i);

const stop=document.createElement("button");
stop.className="stop";
stop.textContent="DETENER";
stop.onclick=()=>stopServer(i);

const del=document.createElement("button");
del.textContent="ELIMINAR";
del.onclick=()=>deleteServer(i);

card.append(name,version,status,start,stop,del);
list.appendChild(card);
});
}

function createServer(){
const input=document.getElementById("serverName");
const name=input.value.trim();
const version=document.getElementById("serverVersion").value;

if(!name){
alert("Escribe un nombre.");
return;
}

servers.push({
id:crypto.randomUUID(),
name,
version,
status:"DETENIDO"
});

input.value="";
save();
render();
}

function startServer(i){
alert("Este servidor aún no está conectado a un motor de hosting real.");
}

function stopServer(i){
alert("Este servidor aún no está conectado a un motor de hosting real.");
}

function deleteServer(i){
if(!confirm("¿Eliminar este registro?"))return;
servers.splice(i,1);
save();
render();
}

function openConsole(){
alert("Consola pendiente de conectar al backend.");
}

function openPlayers(){
alert("Jugadores pendiente de conectar al backend.");
}

function openSettings(){
alert("Configuración pendiente de conectar al backend.");
}

render();
