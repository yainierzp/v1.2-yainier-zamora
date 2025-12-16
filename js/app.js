const menu = document.querySelector(".hamburguesa");
/*pongo el .querySelector para seleccionar los elementos con nombre de clase que se encuentra dentro del () */
const navegacion = document.querySelector(".navegacion");

const imagenes = document.querySelectorAll("img");
const btnTodos = document.querySelector(".todos");
const btnDeportes = document.querySelector(".deportes");
const btnCulturas = document.querySelector(".culturas");
const btnGastronomias = document.querySelector(".gastronomias");
const btnTurismos = document.querySelector(".turismos");
const contenedorTematicas = document.querySelector(".tematicas ");
/*SSELECCIONAR BOTONES */
// con querySelector seleccionamos

document.addEventListener("DOMContentLoaded", () => {
  /*permite mostar las funciones que programo*/
  eventos();
  tematicas();
});
const eventos = () => {
  menu.addEventListener("click", abrirMenu);
};
const abrirMenu = () => {
  navegacion.classList.remove("ocultar");
  botonCerrar();
};

//*******Programando el boton de cerrar********* */

const botonCerrar = () => {
  const btnCerrar = document.createElement("p");
  const overlay = document.createElement("div");
  overlay.classList.add("pantalla-completa");
  const body = document.querySelector("body");
  if (document.querySelectorAll(".pantalla-completa").length > 0)
    return; /*quitar la repeticon del div en consola*/
  body.appendChild(overlay);
  btnCerrar.textContent = "X";
  btnCerrar.classList.add("btn-cerrar");
  navegacion.appendChild(btnCerrar);
  cierreMenu(btnCerrar, overlay); /*el overlay para quitar
                                    el efc opaco*/
  //   console.log(btnCerrar);
};
const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const imagen = entry.target;
      imagen.src = imagen.dataset.src;
      observer.unobserve(imagen);
    }
  });
});

imagenes.forEach((imagen) => {
  observer.observe(imagen);
});
//*******Probramando el cierre del Menu********* */
const cierreMenu = (boton, overlay) => {
  /*Adicionando un evento--->el overlay para quitar el efc opaco*/
  boton.addEventListener("click", () => {
    navegacion.classList.add("ocultar");
    overlay.remove();
    boton.remove();
    // console.log("CERRANDOOOO...");
  });
  overlay.onclick = () => {
    overlay.remove();
    navegacion.classList.add("ocultar");
    boton.remove();
  };
};
const tematicas = () => {
  let tematicasArreglo = [];
  const tematicas = document.querySelectorAll(".tematica");
  tematicas.forEach(
    (tematica) => (tematicasArreglo = [...tematicasArreglo, tematica])
  );
  const deportes = tematicasArreglo.filter(
    (deporte) => deporte.getAttribute("data-tematica") === "deporte"
  );
  console.log(tematicasArreglo);
  const culturas = tematicasArreglo.filter(
    (cultura) => cultura.getAttribute("data-tematica") === "cultura"
  );
  const gastronomias = tematicasArreglo.filter(
    (gastronomica) =>
      gastronomica.getAttribute("data-tematica") === "gastronomica"
  );
  const turismos = tematicasArreglo.filter(
    (turismo) => turismo.getAttribute("data-tematica") === "turismo"
  );
  mostrarPasiones(deportes, culturas, gastronomias, turismos, tematicasArreglo);
};
const mostrarPasiones = (deportes, culturas, gastronomias, turismos, todos) => {
  /*son los elementos que selecciono con querySelector */
  btnDeportes.addEventListener("click", () => {
    limpiarHtml(contenedorTematicas);
    deportes.forEach((deporte) => contenedorTematicas.appendChild(deporte));
  });
  btnCulturas.addEventListener("click", () => {
    limpiarHtml(contenedorTematicas);
    culturas.forEach((cultura) => contenedorTematicas.appendChild(cultura));
  });
  btnGastronomias.addEventListener("click", () => {
    limpiarHtml(contenedorTematicas);
    gastronomias.forEach((gastronomica) =>
      contenedorTematicas.appendChild(gastronomica)
    );
  });

  btnTurismos.addEventListener("click", () => {
    limpiarHtml(contenedorTematicas);
    turismos.forEach((turismo) => contenedorTematicas.appendChild(turismo));
  });
  btnTodos.addEventListener("click", () => {
    limpiarHtml(contenedorTematicas);
    todos.forEach((todo) => contenedorTematicas.appendChild(todo));
  });
};
const limpiarHtml = (contenedor) => {
  while (contenedor.firstChild) {
    contenedor.removeChild(contenedor.firstChild);
  }
};
