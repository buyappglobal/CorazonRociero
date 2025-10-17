import { Language } from "../types";

type Translation = {
  [key: string]: string;
};

type Translations = {
  [key in Language]: Translation;
};

export const translations: Translations = {
  es: {
    appTitle: "Corazón Rociero",
    // Navbar
    navHistory: "Historia",
    navBrotherhoods: "Hermandades",
    navNews: "Noticias",
    navCommunity: "Comunidad",
    navLinks: "Enlaces",
    // Footer
    footerRights: "Todos los derechos reservados.",
    footerSlogan: "Una aplicación para vivir la devoción.",
    // News Page
    readMore: "Leer más",
    newsTitle: "Actualidad Rociera",
    newsSubtitle: "Las últimas noticias y eventos del mundo del Rocío.",
    // Brotherhoods Page
    brotherhoodsTitle: "Hermandades Rocieras",
    brotherhoodsSubtitle: "Conoce a las filiales que peregrinan cada año para postrarse ante la Blanca Paloma.",
    brotherhoodsSearchPlaceholder: "Buscar hermandad...",
    // Brotherhood Detail Page
    backToList: "Volver a la lista",
    filialNumber: "Filial Nº{{id}}",
    foundedIn: "Fundada en {{year}}",
    fullHistoryTitle: "Historia Completa",
    interestingFactsTitle: "Datos de Interés",
    associationFoundedLabel: "Fundación como asociación",
    // Community Page
    communityTitle: "Muro Rociero",
    communitySubtitle: "Comparte tu fe, tus vivencias y tus fotos del camino.",
    timestampNow: "Ahora mismo",
    // Post Form
    postFormPlaceholder: "¿Qué sientes, Rociero?",
    postFormButton: "Publicar",
    postFormAuthor: "Tú Mismo",
    // Links Page
    linksTitle: "Enlaces de Interés",
    linksSubtitle: "Recursos útiles para el peregrino y el devoto.",
  },
  en: {
    appTitle: "Rociero Heart",
    // Navbar
    navHistory: "History",
    navBrotherhoods: "Brotherhoods",
    navNews: "News",
    navCommunity: "Community",
    navLinks: "Links",
    // Footer
    footerRights: "All rights reserved.",
    footerSlogan: "An application to live the devotion.",
    // News Page
    readMore: "Read more",
    newsTitle: "Rocío News",
    newsSubtitle: "The latest news and events from the world of El Rocío.",
    // Brotherhoods Page
    brotherhoodsTitle: "Rocío Brotherhoods",
    brotherhoodsSubtitle: "Get to know the subsidiary brotherhoods that make the pilgrimage each year to kneel before the 'Blanca Paloma'.",
    brotherhoodsSearchPlaceholder: "Search for a brotherhood...",
    // Brotherhood Detail Page
    backToList: "Back to list",
    filialNumber: "Filial No. {{id}}",
    foundedIn: "Founded in {{year}}",
    fullHistoryTitle: "Full History",
    interestingFactsTitle: "Interesting Facts",
    associationFoundedLabel: "Founded as an association",
    // Community Page
    communityTitle: "Rociero Wall",
    communitySubtitle: "Share your faith, your experiences, and your photos from the path.",
    timestampNow: "Just now",
    // Post Form
    postFormPlaceholder: "What are you feeling, Rociero?",
    postFormButton: "Post",
    postFormAuthor: "Yourself",
    // Links Page
    linksTitle: "Interesting Links",
    linksSubtitle: "Useful resources for the pilgrim and the devotee.",
  },
};