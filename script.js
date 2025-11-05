let menuData = [];

// Cargar el archivo JSON al iniciar
fetch("menu.json")
  .then(response => response.json())
  .then(data => {
    menuData = data;
    generarMenu(); // genera el menú inicial
  })
  .catch(error => console.error("Error cargando JSON:", error));

// Función para generar el menú HTML desde el JSON
function generarMenu() {
  const nav = document.getElementById("menu");
  nav.innerHTML = "";
  const ul = document.createElement("ul");

  menuData.forEach(item => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.textContent = item.nombre;
    a.href = "#";
    li.appendChild(a);

    // Crear submenús si existen
    if (item.submenus && item.submenus.length > 0) {
      const ulSub = document.createElement("ul");
      item.submenus.forEach(sub => {
        const liSub = document.createElement("li");
        const aSub = document.createElement("a");
        aSub.textContent = sub;
        aSub.href = "#";
        liSub.appendChild(aSub);
        ulSub.appendChild(liSub);
      });
      li.appendChild(ulSub);
    }

    ul.appendChild(li);
  });

  nav.appendChild(ul);
}

// Evento para agregar nuevo menú o submenú
document.getElementById("agregarBtn").addEventListener("click", () => {
  const nombreMenu = document.getElementById("menuNombre").value.trim();
  const nombreSub = document.getElementById("submenuNombre").value.trim();

  if (nombreMenu === "") {
    alert("Debes escribir un nombre de menú.");
    return;
  }

  let menuExistente = menuData.find(item => item.nombre.toLowerCase() === nombreMenu.toLowerCase());

  if (menuExistente) {
    // Si ya existe, solo agregamos submenú
    if (nombreSub !== "") {
      menuExistente.submenus.push(nombreSub);
    } else {
      alert("Ese menú ya existe, agrega un submenú si lo deseas.");
      return;
    }
  } else {
    // Si no existe, creamos uno nuevo
    menuData.push({
      nombre: nombreMenu,
      submenus: nombreSub ? [nombreSub] : []
    });
  }

  generarMenu();

  // Limpiar campos
  document.getElementById("menuNombre").value = "";
  document.getElementById("submenuNombre").value = "";
});
