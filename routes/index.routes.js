import express from "express";
import peliculasController from "../controllers/peliculas.controller.js";
import salasController from "../controllers/salas.controller.js";
import funcionesController from "../controllers/funciones.controller.js";
import ticketsController from "../controllers/tickets.controller.js";
import reservacionesController from "../controllers/reservaciones.controller.js";
import usuariosController from "../controllers/usuarios.controller.js";

const router = express.Router();

router.get("/", function (req, res, next) {
  res.render("index", { title: "Sistema de Cine" });
});

router.get("/vistas/login", (req, res) => {
  res.render("login", { title: "Iniciar Sesión" });
});

router.get("/vistas/register", (req, res) => {
  res.render("register", { title: "Registro" });
});

router.get("/vistas/peliculas", async (req, res) => {
  try {
    const response = await peliculasController.mostrarPeliculas();
    res.render("peliculas", { title: "Películas", peliculas: response.data || [] });
  } catch (error) {
    res.status(500).send(error.message);
  }
});

router.get("/vistas/salas", async (req, res) => {
  try {
    const response = await salasController.mostrarSalas();
    res.render("salas", { title: "Salas", salas: response.data || [] });
  } catch (error) {
    res.status(500).send(error.message);
  }
});

router.get("/vistas/funciones", async (req, res) => {
  try {
    const response = await funcionesController.mostrarFunciones();
    const peliculasRes = await peliculasController.mostrarPeliculas();
    const salasRes = await salasController.mostrarSalas();
    res.render("funciones", {
      title: "Funciones",
      funciones: response.data || [],
      peliculas: peliculasRes.data || [],
      salas: salasRes.data || []
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
});

router.get("/vistas/tickets", async (req, res) => {
  try {
    const response = await ticketsController.mostrarTickets();
    const funcionesRes = await funcionesController.mostrarFunciones();
    res.render("tickets", {
      title: "Tickets",
      tickets: response.data || [],
      funciones: funcionesRes.data || []
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
});

router.get("/vistas/reservaciones", async (req, res) => {
  try {
    const response = await reservacionesController.mostrarReservaciones();
    const ticketsRes = await ticketsController.mostrarTickets();
    res.render("reservaciones", {
      title: "Reservaciones",
      reservaciones: response.data || [],
      tickets: ticketsRes.data || []
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
});

router.get("/vistas/usuarios", async (req, res) => {
  try {
    const response = await usuariosController.mostrarUsuarios();
    res.render("usuarios", { title: "Usuarios", usuarios: response.data || [] });
  } catch (error) {
    res.status(500).send(error.message);
  }
});

export default router;
