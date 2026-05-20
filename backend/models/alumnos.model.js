import { Schema, model } from "mongoose";


const EsquemaAlumnos = new Schema({
    nombre: String,
    calificacion: Number,
    Materia: String
})//Esqueleto de una tabla

export const TablaAlumnos = new model("Tabla Alumnos Reprobados", EsquemaAlumnos) //Creacion de una tabla