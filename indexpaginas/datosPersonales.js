const botonesYSubmenus = [
  ["botonDatosPersonales", "submenuDatosPersonales"],
  ["botonInfoAcademica", "submenuInfoAcademica"],
  ["botonInscripcion", "submenuInscripcion"],
  ["botonBuscador", "submenuBuscador"],
  ["botonCatalogo", "submenuCatalogo"],
  ["botonInfoFinanciera", "submenuInfoFinanciera"],
  ["botonTramites", "submenuTramites"],
  ["botonEvaluacion", "submenuEvaluacion"]
];

botonesYSubmenus.forEach(([idBoton, idSubmenu]) => {
  const boton = document.getElementById(idBoton);
  const submenu = document.getElementById(idSubmenu);

  if (boton && submenu) {
    boton.addEventListener("mouseenter", () => {
      submenu.classList.add("oculto");
    });

    submenu.addEventListener("mouseenter", () => {
      submenu.classList.add("oculto");
    });
    boton.addEventListener("mouseleave", () => {
      setTimeout(() => {
        if (!submenu.matches(':hover') && !boton.matches(':hover')) {
          submenu.classList.remove("oculto");
        }
      }, 100); 
    });
    submenu.addEventListener("mouseleave", () => {
      setTimeout(() => {
        if (!submenu.matches(':hover') && !boton.matches(':hover')) {
          submenu.classList.remove("oculto");
        }
      }, 100);
    });
  }
});

const imagenInicio = document.getElementById("imagenInicio");
imagenInicio.addEventListener("click", function(){
  window.location.href = "../index.html";
})