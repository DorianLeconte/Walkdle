"use strict";

/**
 * represents an intresting place in the city of Caen
 * @param {string} name the name of the place
 * @param {string} [https://maps.app.goo.gl/xxx] the link to the place on google maps
 * @param {number} dexNb the dex number of the place
 * @param {string} [data/image.png] the relative path from main.js to an image
 */
class Place {
    constructor(name, mapsLink, dexNb, image = "data/CaenDefault.png") {
        this.name = name;
        this.mapsLink = mapsLink;
        this.dexNb = dexNb;
        this.image = image;
    }
}
  
const stadeMalherbe = new Place("Stade Malherbe", "https://maps.app.goo.gl/9jo8c3zvK4uj3Zp99", 1, "");
const parcNoisette = new Place("Parc des Noisettes", "https://maps.app.goo.gl/UVDJxeByVicqFgzH7", 2, "");
const palaisSport = new Place("Palais des Sports", "https://maps.app.goo.gl/Jn98MEjkrUFYCYWDA", 3, "");
const zenith = new Place("Zenith de Caen", "https://maps.app.goo.gl/woJ84doS25CmCZq58", 4, "");
const arquetteRummet = new Place("Arquette rummet", "https://maps.app.goo.gl/FXL6myLTq8xbkB1e8", 5, "");
const pont1 = new Place("Pont au dessus de l'Orne", "https://maps.app.goo.gl/WXPcbrpmRoeCCQkW9", 6, "");
const collineOiseaux = new Place("Parc de la colline aux Oiseaux", "https://maps.app.goo.gl/JR344AknDXb8PFj46", 7, "");
const memorial = new Place("Mémorial de Caen", "https://maps.app.goo.gl/SVQ9ukqeSMQMeEzr8", 8, "");
const rondPoint1 = new Place("Rond Point un peu cool", "https://maps.app.goo.gl/S5HWnPMpn1CEp4P77", 9, "");
const valleeJardins = new Place("La Vallée des jardins", "https://maps.app.goo.gl/KnGBm48bdGW1mKot8", 10, "");
const jardinPlantes = new Place("Le Jardin des Plantes", "https://maps.app.goo.gl/rN6SpwvedRqfMcHbA", 11, "");
const saintJulien = new Place("L'église Saint Julien", "https://maps.app.goo.gl/pVG3F1dxDnNzVfM39", 12, "");
const chateau = new Place("Château de Guillaume le Conquérant", "https://maps.app.goo.gl/FHnkFPDeVwJ4JSDF8", 13, "");
const parcAbbayeDame = new Place("Le Parc de l'Abbaye aux dames", "https://maps.app.goo.gl/mfZPNZKusiT5ajfW8", 14, "");
const abbayeDames = new Place("l'Abbaye aux Dames", "https://maps.app.goo.gl/yniBwmSG4Xpt3F6E8", 15, "");
const grandCedre = new Place("Le Grand Cèdre", "https://maps.app.goo.gl/AbVfjroAJQyTjFcG7", 16, "");
const tribunal = new Place("le Tribunal Judiciaire", "https://maps.app.goo.gl/BFcHHRTFGcjEUhXP9", 17, "");
const cargo = new Place("le Cargö", "https://maps.app.goo.gl/kC8nhEBgNs4M6sda7", 18, "");
const tocqueville = new Place("Bibliothèque Alexis de Tocqueville", "https://maps.app.goo.gl/RBY6UQWr8QdsSmE3A", 19, "");
const polaris = new Place("La sculpture Polaris", "https://maps.app.goo.gl/a7uwdG1RUxGFuPW87", 20, "");
const claudeDecaen = new Place("Parc Claude Decaen", "https://maps.app.goo.gl/xP8EGHst4PfFPF3A6", 21, "");
const parcCormelle = new Place("Parc de Cormelle le Royal", "https://maps.app.goo.gl/mgi2AFo4MaBtiQfS8", 22, "");
const egliseSaintVigor = new Place("Eglise Saint Vigor", "https://maps.app.goo.gl/miMjG7jJhXtryHna6", 23, "");
const parcOdon = new Place("Parc de l'Odon", "https://maps.app.goo.gl/rR5kGF3Rf5pgSNXc8", 24, "");
const jardinsFamiliaux = new Place("Jardins Familiaux", "https://maps.app.goo.gl/QcZkK8udUoEdsuiL7", 25, "");
const egliseSaintPierre = new Place("Eglise Saint Pierre", "https://maps.app.goo.gl/zUpHArWmdZEMyDMt9", 26, "");
const placeRepublique = new Place("Place de la République", "https://maps.app.goo.gl/XJYbU1GgCGxV2Ky6A", 27, "");
const esplanadeJmLouvel = new Place("Esplanade Jean Marie Louvel", "https://maps.app.goo.gl/62QKrHGp9uS4vcW78", 28, "");
const hdv = new Place("Hôtel de ville", "https://maps.app.goo.gl/4kpjiCnKgutFanxb9", 29, "");
const lettreXxl = new Place("des lettres XXL", "https://maps.app.goo.gl/cJiE7UxmDKfphjBn9", 30, "");
const abbayeHommes = new Place("l'Abbaye aux Hommes", "https://maps.app.goo.gl/5jwaqC9upHzv8aBA7", 31, "");
const palaisJustice = new Place("l'Ancien Palais de Justice", "https://maps.app.goo.gl/CEsNmM232nUEyvek7", 32, "");
const patinoire = new Place("Patinoire", "https://maps.app.goo.gl/RBJGmbkujqqbB5Bw5", 33, "");
const lacPrairie = new Place("le Lac de la Prairie", "https://maps.app.goo.gl/aZem7Gx7FAezVZA16", 34, "");
const parcVenelle = new Place("Parc Venelle aux Champs", "https://maps.app.goo.gl/xJMZ7imRrrE29ikTA", 35, "");
const rives = new Place("les Rives de l'Orne", "https://maps.app.goo.gl/zM1CxdgeZH7XCmJW8", 36, "");

const places = [
    stadeMalherbe,
    parcNoisette,
    palaisSport,
    zenith,
    arquetteRummet,
    pont1,
    collineOiseaux,
    memorial,
    rondPoint1,
    valleeJardins,
    jardinPlantes,
    saintJulien,
    chateau,
    parcAbbayeDame,
    abbayeDames,
    grandCedre,
    tribunal,
    cargo,
    tocqueville,
    polaris,
    claudeDecaen,
    parcCormelle,
    egliseSaintVigor,
    parcOdon,
    jardinsFamiliaux,
    egliseSaintPierre,
    placeRepublique,
    esplanadeJmLouvel,
    hdv,
    lettreXxl,
    abbayeHommes,
    palaisJustice,
    patinoire,
    lacPrairie,
    parcVenelle,
    rives,
];

console.log("places.js loaded correctly !");