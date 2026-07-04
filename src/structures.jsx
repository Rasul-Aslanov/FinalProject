import React, { useState, useContext, useEffect } from "react";
import { AppContext } from "./context/AppContext";
import Back from "./images/download.jpg";

// High-fidelity cover graphics imports (from generated web assets)
import HeroImg from "./images/web_design_hero.png";
import UIImg from "./images/ui_components.png";
import WireImg from "./images/wireframe_to_ui.png";
import SaasImg from "./images/saas_landing.png";
import ShopImg from "./images/ecommerce_shop.png";
import BlogImg from "./images/blog_studio.png";

// Translation dictionary for dynamic internationalization
const TRANSLATIONS = {
  en: {
    title: "Ready UI Structures",
    subtitle: "A professional design vault containing 10 Navbars and 10 Footers.",
    freeBadge: "Free",
    premiumBadge: "Premium Pro",
    lockText: "Unlock Premium Code Structure",
    lockSub: "Upgrade to Premium to get full access to copy and paste this code.",
    upgradeBtn: "Unlock Premium Access",
    copyBtn: "Copy Component Code",
    copied: "Copied!",
    previewTab: "Live Preview",
    codeTab: "JSX Code Structure",
    simUser: "Account Status Simulation",
    freeTier: "Free Tier",
    premiumTier: "Premium Pro",
    simFree: "Simulate Free Tier",
    simPremium: "Unlock Premium Pro (Free)",
    navbarsHeader: "10 Navbars structures",
    footersHeader: "10 Footers structures",
    langLabel: "Language",
    docsGuide: "Structure Explanation",
    benefitsHeader: "Premium Code Package Benefits",
    benefit1: "⚡ Boilerplate Integration: Clean React functional components.",
    benefit2: "🎨 Dynamic Variables: Synced with AppContext layout configurations.",
    benefit3: "🔥 Interactive States: Custom hover indicators and drop-downs.",
    benefit4: "📱 Fully Responsive: Mobile expanded drawer configurations built-in.",
    navbarSection: "Navbars",
    footerSection: "Footers",
    home: "Home",
    features: "Features",
    pricing: "Pricing",
    contact: "Contact",
    searchPlaceholder: "Search...",
    login: "Log In",
    signup: "Sign Up",
    logout: "Log Out",
    products: "Products",
    company: "Company",
    resources: "Resources",
    legal: "Legal",
    subscribe: "Subscribe",
    newsletterText: "Sign up for updates.",
    rightsReserved: "All rights reserved.",
    walkthroughLabel: "Walkthrough of key features in the selected structure.",
    linesDetail: "File lines details",
  },
  es: {
    title: "Estructuras de UI Listas",
    subtitle: "Una bóveda de diseño profesional que contiene 10 Barras de Navegación y 10 Pies de Página.",
    freeBadge: "Gratis",
    premiumBadge: "Premium Pro",
    lockText: "Desbloquear Estructura de Código Premium",
    lockSub: "Actualice a Premium para obtener acceso completo para copiar y pegar este código.",
    upgradeBtn: "Desbloquear Acceso Premium",
    copyBtn: "Copiar Código del Componente",
    copied: "¡Copiado!",
    previewTab: "Vista Previa en Vivo",
    codeTab: "Estructura de Código JSX",
    simUser: "Simulación del Estado de la Cuenta",
    freeTier: "Nivel Gratis",
    premiumTier: "Premium Pro",
    simFree: "Simular Nivel Gratis",
    simPremium: "Desbloquear Premium Pro (Gratis)",
    navbarsHeader: "10 Estructuras de Barras de Navegación",
    footersHeader: "10 Estructuras de Pies de Página",
    langLabel: "Idioma",
    docsGuide: "Explicación de la Estructura",
    benefitsHeader: "Beneficios del Paquete de Código Premium",
    benefit1: "⚡ Integración de Plantilla: Componentes funcionales limpios de React.",
    benefit2: "🎨 Variables Dinámicas: Sincronizadas con los estados de AppContext.",
    benefit3: "🔥 Estados Interactivos: Indicadores de hover y dropdowns personalizados.",
    benefit4: "📱 Totalmente Responsivo: Configuración integrada de cajón móvil expandible.",
    navbarSection: "Barras de Navegación",
    footerSection: "Pies de Página",
    home: "Inicio",
    features: "Características",
    pricing: "Precios",
    contact: "Contacto",
    searchPlaceholder: "Buscar...",
    login: "Iniciar Sesión",
    signup: "Registrarse",
    logout: "Cerrar Sesión",
    products: "Productos",
    company: "Compañía",
    resources: "Recursos",
    legal: "Aviso Legal",
    subscribe: "Suscribirse",
    newsletterText: "Regístrese para recibir actualizaciones.",
    rightsReserved: "Todos los derechos reservados.",
    walkthroughLabel: "Recorrido de características clave en la estructura seleccionada.",
    linesDetail: "Detalles de líneas de archivo",
    items: {
      "nav-1": {
        name: "Barra de Navegación Simple y Limpia",
        desc: "Encabezado lineal tradicional con listas horizontales estándar y un botón de inicio de sesión.",
        linesExplanation: "Líneas 1-40 configuran una cuadrícula de fila adaptable simple. Comprueba los estados abiertos usando un booleano de estado."
      },
      "nav-2": {
        name: "Barra de Navegación de Doble Cubierta",
        desc: "Barra de diseño dual. El nivel superior presenta detalles de información y el nivel inferior alberga enlaces de la página.",
        linesExplanation: "Líneas 3-18 manejan la cubierta superior de contacto. Líneas 20-45 muestran los enlaces del menú móvil."
      },
      "nav-3": {
        name: "Barra con Logo Centrado",
        desc: "Encabezado simétrico y equilibrado que muestra el logotipo de la marca centrado con navegación en los lados.",
        linesExplanation: "Líneas 10-25 colocan el logotipo de la marca en el centro absoluto. Utiliza matrices de menús divididos."
      },
      "nav-4": {
        name: "Consola de Búsqueda del Panel de Control",
        desc: "Barra de navegación con barras de búsqueda integradas, alertas de notificación y menús desplegables de avatar.",
        linesExplanation: "Líneas 8-16 muestran indicadores de búsqueda absoluta. Líneas 24-42 gestionan menús desplegables de avatar."
      },
      "nav-5": {
        name: "Enlaces Simples Centrados",
        desc: "Diseño limpio que centra los enlaces de navegación de la página. El logo de la marca se muestra a la izquierda.",
        linesExplanation: "Líneas 4-12 alinean la cuadrícula de enlaces centrales. Líneas 15-28 utilizan enlaces de pantalla adaptables."
      },
      "nav-6": {
        name: "Barra de Compras E-Commerce",
        desc: "Encabezado de tienda en línea que incluye búsqueda directa de productos, contador de favoritos y cesta desplegable.",
        linesExplanation: "Líneas 12-25 implementan indicadores de lista de artículos. Actualizaciones dinámicas de insignias."
      },
      "nav-7": {
        name: "Encabezado de Mega Menú",
        desc: "Panel de navegación multicapa que expone amplias cuadrículas de categorías al pasar el cursor. Diseñado para gran contenido.",
        linesExplanation: "Líneas 18-35 coordinan las superposiciones relativas. Transiciones de entrada suaves."
      },
      "nav-8": {
        name: "Barra de Aplicación Sin Fricciones",
        desc: "Navegación SaaS para startups que incluye selector de tema oscuro y llamadas a la acción claras.",
        linesExplanation: "Líneas 11-19 vinculan la configuración de devolución de llamada. Muestra activadores de pago secundarios."
      },
      "nav-9": {
        name: "Navegación de Portafolios Creativos",
        desc: "Barra moderna con bordes animados, enlaces a redes sociales y elementos de menú difuminados.",
        linesExplanation: "Líneas 15-29 configuran animaciones de borde. Utiliza transiciones de desenfoque de fondo."
      },
      "nav-10": {
        name: "Barra con Superposición de CTA de Acción",
        desc: "Barra de navegación de aterrizaje tecnológica que presenta botones de llamada a la acción con degradado brillante.",
        linesExplanation: "Líneas 15-22 configuran estados de contenedor para activadores de llamadas a la acción animados."
      },
      "foot-1": {
        name: "Pie de Página Simple de Derechos de Autor",
        desc: "Estructura de pie de página minimalista que muestra detalles de derechos de autor con enlaces de redes sociales.",
        linesExplanation: "Líneas 4-15 muestran filas de diseño de contenedor flex simple. Se alinea al centro en móviles."
      },
      "foot-2": {
        name: "Pie de Página con Enlaces de Tres Columnas",
        desc: "Pie de página de enlaces estructurados que muestra encabezados de categorías con enlaces de lista.",
        linesExplanation: "Líneas 6-30 organizan tablas de diseño de cuadrícula utilizando listas flexibles estándar."
      },
      "foot-3": {
        name: "Pie de Página de Suscripción al Boletín",
        desc: "Diseño interactivo de formulario de boletín que incluye encabezados de descripción y redes sociales.",
        linesExplanation: "Líneas 12-28 configuran comportamientos estándar de envío de formularios. Vinculaciones de validación de entradas."
      },
      "foot-4": {
        name: "Red de Redes Sociales en Pie de Página",
        desc: "Diseño limpio que enfatiza los iconos de redes sociales, el logotipo y la información legal.",
        linesExplanation: "Líneas 5-18 muestran cuadrículas de iconos. Flujo flexible totalmente adaptable."
      },
      "foot-5": {
        name: "Pie de Página Minimalista Centrado",
        desc: "Diseño completamente alineado que coloca el logotipo, la fila de navegación y los derechos de autor centrados.",
        linesExplanation: "Líneas 3-15 alinean al centro los elementos. Espaciados estándar."
      },
      "foot-6": {
        name: "Mega Pie de Página de Startup Tecnológica",
        desc: "Pie de página denso con cuatro columnas de lista, suscripción al boletín, selector de tema oscuro y credenciales.",
        linesExplanation: "Líneas 14-42 organizan estructuras de cuadrícula múltiple. Escalado responsivo."
      },
      "foot-7": {
        name: "Pie de Página de Doble Cubierta con Bordes",
        desc: "Presenta una sección de contacto superior y enlaces de mapa de sitio de varias columnas en la parte inferior.",
        linesExplanation: "Líneas 8-22 dividen los elementos superior e inferior. Estilos de línea de separación."
      },
      "foot-8": {
        name: "Pie de Página de Portal Legal Limpio",
        desc: "Pie de página minimalista centrado en avisos legales, políticas de privacidad, términos y cookies.",
        linesExplanation: "Líneas 4-15 muestran diseños de texto de ancho completo. Estilos de alineación de enlaces."
      },
      "foot-9": {
        name: "Pie de Página Visual de Restaurante",
        desc: "Muestra el horario comercial, campos de mapa de ubicación, botones de reserva y credenciales.",
        linesExplanation: "Líneas 10-25 colocan mapas y cuadrículas de horarios. Diseños de espaciado."
      },
      "foot-10": {
        name: "Pie de Página de Red Moderna Web3",
        desc: "Diseño tecnológico que destaca canales de Discord/Telegram, guías de documentación y estado de red.",
        linesExplanation: "Líneas 12-24 muestran indicadores de estado en línea. Estilos de fondo degradado."
      }
    }
  },
  fr: {
    title: "Structures UI Prêtes",
    subtitle: "Un coffre-fort de conception professionnelle contenant 10 Barres de Navigation et 10 Pieds de Page.",
    freeBadge: "Gratuit",
    premiumBadge: "Premium Pro",
    lockText: "Déverrouiller le Code Premium",
    lockSub: "Passez à Premium pour copier et coller la structure complète du code.",
    upgradeBtn: "Activer l'Accès Premium",
    copyBtn: "Copier le Code du Composant",
    copied: "Copié!",
    previewTab: "Aperçu en Direct",
    codeTab: "Structure du Code JSX",
    simUser: "Simulation de Statut de Compte",
    freeTier: "Niveau Gratuit",
    premiumTier: "Premium Pro",
    simFree: "Simuler le Niveau Gratuit",
    simPremium: "Déverrouiller Premium Pro (Gratuit)",
    navbarsHeader: "10 Barres de Navigation",
    footersHeader: "10 Pieds de Page",
    langLabel: "Langue",
    docsGuide: "Explication de la Structure",
    benefitsHeader: "Avantages du Package de Code Premium",
    benefit1: "⚡ Intégration Facile: Composants fonctionnels React propres.",
    benefit2: "🎨 Variables Dynamiques: Synchronisées avec les configurations AppContext.",
    benefit3: "🔥 Éléments Interactifs: Menus déroulants et états de survol personnalisés.",
    benefit4: "📱 100% Responsif: Tiroir mobile extensible configuré d'office.",
    navbarSection: "Barres de Navigation",
    footerSection: "Pieds de Page",
    home: "Accueil",
    features: "Fonctionnalités",
    pricing: "Tarifs",
    contact: "Contact",
    searchPlaceholder: "Rechercher...",
    login: "Connexion",
    signup: "S'inscrire",
    logout: "Déconnexion",
    products: "Produits",
    company: "Entreprise",
    resources: "Ressources",
    legal: "Mentions Légales",
    subscribe: "S'abonner",
    newsletterText: "Abonnez-vous aux mises à jour.",
    rightsReserved: "Tous droits réservés.",
    walkthroughLabel: "Aperçu des fonctionnalités clés dans la structure sélectionnée.",
    linesDetail: "Détails des lignes de fichier",
    items: {
      "nav-1": {
        name: "Barre Simple et Propre",
        desc: "En-tête linéaire traditionnel avec des listes horizontales standard et une action de bouton de connexion.",
        linesExplanation: "Les lignes 1 à 40 configurent une grille simple et réactive. Vérifie l'état d'ouverture."
      },
      "nav-2": {
        name: "Barre de Navigation Double",
        desc: "Double barre de mise en page. Le niveau supérieur contient les coordonnées et le niveau inférieur héberge les liens.",
        linesExplanation: "Les lignes 3 à 18 gèrent la section supérieure. Les lignes 20 à 45 affichent les liens mobiles."
      },
      "nav-3": {
        name: "Barre avec Logo Centré",
        desc: "En-tête symétrique affichant le logo de la marque au centre avec navigation sur les côtés.",
        linesExplanation: "Les lignes 10 à 25 placent le logo de la marque au centre absolu. Utilise des menus divisés."
      },
      "nav-4": {
        name: "Console de Recherche Administrateur",
        desc: "Barre de navigation de tableau de bord avec barres de recherche intégrées, alertes et menu d'avatar.",
        linesExplanation: "Les lignes 8 à 16 affichent la recherche. Les lignes 24 à 42 gèrent les menus d'avatar."
      },
      "nav-5": {
        name: "Liens Centrés Simples",
        desc: "Mise en page épurée centrant les liens de navigation. Logo de marque positionné à gauche.",
        linesExplanation: "Les lignes 4 à 12 alignent la grille de liens centraux. Les lignes 15 à 28 gèrent l'adaptabilité."
      },
      "nav-6": {
        name: "Barre d'E-Commerce et Panier",
        desc: "En-tête de boutique en ligne comprenant la recherche de produits, les favoris et panier d'achat.",
        linesExplanation: "Les lignes 12 à 25 gèrent les compteurs d'articles du panier. Mises à jour des badges."
      },
      "nav-7": {
        name: "En-tête de Mega Menu",
        desc: "Panneau de navigation multicouche affichant de larges grilles de catégories au survol. Idéal pour les grands sites.",
        linesExplanation: "Les lignes 18 à 35 coordonnent les volets de survol. Transitions d'entrée douces."
      },
      "nav-8": {
        name: "Barre d'Application SaaS",
        desc: "Navigation de startup comprenant un sélecteur de thème sombre et des appels à l'action clairs.",
        linesExplanation: "Les lignes 11 à 19 lient les configurations. Expose les déclencheurs de commande."
      },
      "nav-9": {
        name: "Navigation Portfolio Créatif",
        desc: "Barre moderne avec bordures animées, liens vers les réseaux sociaux et volets avec flou de fond.",
        linesExplanation: "Les lignes 15 à 29 configurent les bordures animées. Utilise le flou d'arrière-plan."
      },
      "nav-10": {
        name: "Barre avec Appel à l'Action Lumineux",
        desc: "Barre de navigation technologique avec des boutons d'appel à l'action à dégradé lumineux.",
        linesExplanation: "Les lignes 15 à 22 configurent les conteneurs pour les boutons d'appels animés."
      },
      "foot-1": {
        name: "Pied de Page avec Mentions de Droits",
        desc: "Pied de page minimaliste affichant les droits d'auteur en ligne avec les icônes de réseaux sociaux.",
        linesExplanation: "Les lignes 4 à 15 affichent des lignes simples. Aligné au centre sur mobile."
      },
      "foot-2": {
        name: "Pied de Page avec Liens en 3 Colonnes",
        desc: "Pied de page structuré affichant les en-têtes de catégorie avec des listes de liens.",
        linesExplanation: "Les lignes 6 à 30 organisent la grille à l'aide de listes flexibles standard."
      },
      "foot-3": {
        name: "Pied de Page d'Abonnement à la Newsletter",
        desc: "Formulaire d'abonnement interactif comprenant des titres de description et des réseaux sociaux.",
        linesExplanation: "Les lignes 12 à 28 configurent la soumission de formulaire et la validation des champs."
      },
      "foot-4": {
        name: "Pied de Page avec Icônes Sociales",
        desc: "Mise en page épurée mettant l'accent sur les icônes sociales, le logo et les mentions légales.",
        linesExplanation: "Les lignes 5 à 18 affichent la grille d'icônes. Flux flexible totalement adaptatif."
      },
      "foot-5": {
        name: "Pied de Page Minimaliste Centré",
        desc: "Mise en page entièrement centrée plaçant le logo, la ligne de navigation et les droits d'auteur.",
        linesExplanation: "Les lignes 3 à 15 alignent les éléments au centre. Espacements standards."
      },
      "foot-6": {
        name: "Mega Pied de Page de Startup",
        desc: "Pied de page complet avec quatre listes de colonnes, newsletter, thème et mentions.",
        linesExplanation: "Les lignes 14 à 42 organisent les structures multi-grilles. Redimensionnement réactif."
      },
      "foot-7": {
        name: "Pied de Page à Double Deck Bordé",
        desc: "Présente une section de contact supérieure et des liens de sitemap sur le deck inférieur.",
        linesExplanation: "Les lignes 8 à 22 séparent le haut et le bas. Ligne de bordure de séparation."
      },
      "foot-8": {
        name: "Pied de Page Portail Légal Épuré",
        desc: "Pied de page minimaliste axé sur les mentions légales, confidentialité, conditions et cookies.",
        linesExplanation: "Les lignes 4 à 15 affichent le texte en pleine largeur. Style d'alignement des liens."
      },
      "foot-9": {
        name: "Pied de Page Visuel de Restaurant",
        desc: "Affiche les heures d'ouverture, la carte d'emplacement, boutons de réservation et coordonnées.",
        linesExplanation: "Les lignes 10 à 25 placent la carte et les horaires de fonctionnement."
      },
      "foot-10": {
        name: "Pied de Page Réseau Web3 Moderne",
        desc: "Mise en page technologique mettant en valeur les salons Discord/Telegram et état du réseau.",
        linesExplanation: "Les lignes 12 à 24 affichent l'indicateur de statut en ligne. Dégradé de fond."
      }
    }
  },
  de: {
    title: "Fertige UI-Strukturen",
    subtitle: "Ein professioneller Design-Tresor mit 10 Navigationsleisten und 10 Fußzeilen.",
    freeBadge: "Kostenlos",
    premiumBadge: "Premium Pro",
    lockText: "Premium-Code Freischalten",
    lockSub: "Aktualisieren Sie auf Premium, um diesen Code vollständig zu kopieren.",
    upgradeBtn: "Premium-Zugriff Freischalten",
    copyBtn: "Komponentencode Kopieren",
    copied: "Kopiert!",
    previewTab: "Live-Vorschau",
    codeTab: "JSX-Codestruktur",
    simUser: "Konto-Status Simulation",
    freeTier: "Kostenlose Stufe",
    premiumTier: "Premium Pro",
    simFree: "Kostenlose Stufe simulieren",
    simPremium: "Premium Pro freischalten (Kostenlos)",
    navbarsHeader: "10 Navigationsleisten-Strukturen",
    footersHeader: "10 Fußzeilen-Strukturen",
    langLabel: "Sprache",
    docsGuide: "Strukturerklärung",
    benefitsHeader: "Vorteile des Premium-Codepakets",
    benefit1: "⚡ Einfache Integration: Saubere funktionale React-Komponenten.",
    benefit2: "🎨 Dynamische Variablen: Direkt mit den AppContext-Layouts synchronisiert.",
    benefit3: "🔥 Interaktive Zustände: Eigene Hover-Effekte und Dropdowns.",
    benefit4: "📱 Mobil Optimiert: Integrierte ausklappbare mobile Drawer.",
    navbarSection: "Navigationsleisten",
    footerSection: "Fußzeilen",
    home: "Startseite",
    features: "Funktionen",
    pricing: "Preise",
    contact: "Kontakt",
    searchPlaceholder: "Suchen...",
    login: "Anmelden",
    signup: "Registrieren",
    logout: "Abmelden",
    products: "Produkte",
    company: "Unternehmen",
    resources: "Ressourcen",
    legal: "Rechtliches",
    subscribe: "Abonnieren",
    newsletterText: "Melden Sie sich für Updates an.",
    rightsReserved: "Alle Rechte vorbehalten.",
    walkthroughLabel: "Übersicht über die wichtigsten Funktionen in der ausgewählten Struktur.",
    linesDetail: "Details zu den Dateizeilen",
    items: {
      "nav-1": {
        name: "Einfache Saubere Navigationsleiste",
        desc: "Klassischer linearer Header mit Standard-Linklisten und einer Schaltfläche für die Anmeldung.",
        linesExplanation: "Die Zeilen 1–40 richten ein einfaches responsives Zeilenraster ein. Prüft den Status."
      },
      "nav-2": {
        name: "Doppeldeck-Navigationsleiste",
        desc: "Zweistufige Leiste. Die obere Ebene enthält Kontaktinfos, die untere die Hauptlinks.",
        linesExplanation: "Die Zeilen 3–18 steuern das obere Deck. Die Zeilen 20–45 rendern mobile Drawer-Links."
      },
      "nav-3": {
        name: "Navigationsleiste mit Zentriertem Logo",
        desc: "Symmetrischer Header mit zentriertem Logo und Links auf beiden Seiten.",
        linesExplanation: "Die Zeilen 10–25 platzieren das Logo im absoluten Zentrum. Verwendet geteilte Menüs."
      },
      "nav-4": {
        name: "Dashboard-Suchkonsole",
        desc: "Navigationsleiste für Admin-Panels mit integrierter Suche, Benachrichtigungen und Avatar-Dropdowns.",
        linesExplanation: "Die Zeilen 8–16 rendern Suchindikatoren. Die Zeilen 24–42 verwalten das Dropdown-Menü."
      },
      "nav-5": {
        name: "Einfache Zentrierte Links",
        desc: "Saubere Navigationsleiste mit zentrierten Links. Das Logo befindet sich links.",
        linesExplanation: "Die Zeilen 4–12 richten das Linkraster aus. Die Zeilen 15–28 verwalten die Responsivität."
      },
      "nav-6": {
        name: "E-Commerce-Shopping-Leiste",
        desc: "Online-Shop-Header mit Produktsuche, Favoriten-Zähler und Warenkorb-Dropdown.",
        linesExplanation: "Die Zeilen 12–25 implementieren Warenkorb-Zähler. Dynamische Badge-Aktualisierungen."
      },
      "nav-7": {
        name: "Mega-Menü-Header",
        desc: "Mehrschichtiges Panel, das beim Hovern breite Raster anzeigt. Für inhaltsreiche Portale.",
        linesExplanation: "Die Zeilen 18–35 koordinieren Hover-Overlays. Sanfte Einblendeffekte."
      },
      "nav-8": {
        name: "Reibungslose App-Navigationsleiste",
        desc: "SaaS-Header mit Theme-Umschalter (Dunkel) und klaren Registrierungs-Schaltflächen.",
        linesExplanation: "Die Zeilen 11–19 binden Callbacks ein. Zeigt sekundäre Checkout-Trigger."
      },
      "nav-9": {
        name: "Kreative Portfolio-Navigationsleiste",
        desc: "Moderne Leiste mit animierten Rändern, Social-Media-Links und Weichzeichnungseffekten.",
        linesExplanation: "Die Zeilen 15–29 verwalten Randanimationen. Verwendet Hintergrund-Weichzeichnung."
      },
      "nav-10": {
        name: "Navigationsleiste mit Leuchtenden CTAs",
        desc: "Tech-SaaS-Header mit animierten, leuchtenden Call-to-Action-Schaltflächen.",
        linesExplanation: "Die Zeilen 15–22 konfigurieren Container-Status für animierte Trigger-Zustände."
      },
      "foot-1": {
        name: "Einfache Copyright-Fußzeile",
        desc: "Minimalistische Fußzeile mit Copyright-Details und Social-Media-Links in einer Reihe.",
        linesExplanation: "Die Zeilen 4–15 rendern das flexible Layout. Zentriert auf Mobilgeräten."
      },
      "foot-2": {
        name: "Drei-Spalten-Link-Fußzeile",
        desc: "Saubere Link-Fußzeile mit Kategorie-Überschriften und geordneten Linklisten.",
        linesExplanation: "Die Zeilen 6–30 strukturieren das Raster mithilfe von standardmäßigen Flex-Listen."
      },
      "foot-3": {
        name: "Newsletter-Abonnement-Fußzeile",
        desc: "Interaktives Layout mit Newsletter-Formular, Beschreibungen und Social-Media-Icons.",
        linesExplanation: "Die Zeilen 12–28 verwalten das Absenden von Formularen und die Validierung."
      },
      "foot-4": {
        name: "Social-Media-Raster-Fußzeile",
        desc: "Sauberes Layout mit Fokus auf Social-Media-Icons, Logo und rechtlichen Hinweisen.",
        linesExplanation: "Die Zeilen 5–18 ordnen Icons im Raster an. Flexibler, responsiver Fluss."
      },
      "foot-5": {
        name: "Zentrierte Minimalistische Fußzeile",
        desc: "Komplett zentriertes Layout mit Logo, Navigationslinks und Copyright.",
        linesExplanation: "Die Zeilen 3–15 zentrieren alle Elemente. Standardabstände."
      },
      "foot-6": {
        name: "Mega-Fußzeile für Tech-Startups",
        desc: "Dichte Fußzeile mit vier Spalten, Newsletter-Formular, Theme-Tracker und Links.",
        linesExplanation: "Die Zeilen 14–42 strukturieren das Raster. Responsives Skalieren der Spalten."
      },
      "foot-7": {
        name: "Doppeldeck-Fußzeile mit Rändern",
        desc: "Oben Kontaktinfos, unten ein mehrspaltiges Linkraster.",
        linesExplanation: "Die Zeilen 8–22 trennen das obere vom unteren Deck. Rahmen-Trennlinie."
      },
      "foot-8": {
        name: "Saubere Rechtliche Portal-Fußzeile",
        desc: "Fokus auf rechtliche Hinweise, Datenschutzrichtlinien, AGB und Cookies.",
        linesExplanation: "Die Zeilen 4–15 rendern die Textlayouts in voller Breite. Linkausrichtung."
      },
      "foot-9": {
        name: "Visualisierte Restaurant-Fußzeile",
        desc: "Zeigt Öffnungszeiten, Standortkarte, Reservierungslinks und Kontaktdaten.",
        linesExplanation: "Die Zeilen 10–25 platzieren die Karte und die Öffnungszeiten-Tabellen."
      },
      "foot-10": {
        name: "Moderne Web3-Netzwerk-Fußzeile",
        desc: "Tech-Layout mit Fokus auf Discord/Telegram-Kanäle, Dokumentation und Online-Status.",
        linesExplanation: "Die Zeilen 12–24 rendern Online-Status-Anzeigen. Farbverlauf im Hintergrund."
      }
    }
  }
};

export default function Structures() {
  const { user, togglePremium, designConfig, lang, setLang } = useContext(AppContext);
  const [activeSection, setActiveSection] = useState("navbar"); // navbar, footer
  const [activeItemIndex, setActiveItemIndex] = useState(0); // index of active navbar/footer (0-9)
  const [activeTab, setActiveTab] = useState("preview"); // preview, code
  const [copied, setCopied] = useState(false);

  // Responsive state toggles for simulated layouts
  const [simMobileOpen, setSimMobileOpen] = useState(false);
  const [simDropdownOpen, setSimDropdownOpen] = useState(false);
  const [simMegamenuOpen, setSimMegamenuOpen] = useState(false);

  const isPremium = user?.isPremium || false;
  const isLight = designConfig?.theme === "light";
  const textTheme = isLight ? "text-slate-900" : "text-white";
  const bgCardTheme = "bg-[var(--color-theme-surface)] border border-[var(--color-theme-border)] text-[var(--color-theme-text)]";
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  // Sync index on section switch
  useEffect(() => {
    setActiveItemIndex(0);
    setSimMobileOpen(false);
    setSimDropdownOpen(false);
    setSimMegamenuOpen(false);
  }, [activeSection]);

  // List of 10 Navbars with their classifications and structures
  const NAVBARS = [
    {
      id: "nav-1",
      name: "Simple Clean Navbar",
      desc: "Traditional linear header featuring standard horizontal lists and single login button action.",
      tier: "free",
      category: "Minimalist",
      linesExplanation: "Lines 1-40 set up a simple responsive row grid. Checks open states using a state Boolean.",
      code: `import React, { useState } from "react";

export function SimpleCleanNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-white border-b border-slate-200 py-3.5 px-4 text-slate-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <span className="font-extrabold text-md tracking-tight text-slate-900">BrandLogo</span>
        <div className="hidden md:flex gap-6 text-xs font-semibold">
          <a href="#" className="hover:text-blue-600 transition-colors">Home</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Features</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Pricing</a>
        </div>
        <button className="hidden md:block px-4 py-2 bg-slate-950 text-white font-bold text-xs uppercase rounded-lg">
          Log In
        </button>
        <button onClick={() => setOpen(!open)} className="md:hidden text-slate-600 focus:outline-none">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {open ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden pt-3 mt-3 border-t border-slate-100 flex flex-col gap-2.5 text-xs text-left">
          <a href="#" className="font-medium hover:text-blue-600">Home</a>
          <a href="#" className="font-medium hover:text-blue-600">Features</a>
          <a href="#" className="font-medium hover:text-blue-600">Pricing</a>
          <button className="w-full py-2 bg-slate-950 text-white font-bold rounded-lg mt-1">Log In</button>
        </div>
      )}
    </nav>
  );
}`
    },
    {
      id: "nav-2",
      name: "Double Deck Navbar",
      desc: "Dual layout bar. The top tier features info details, and the lower tier hosts core page anchors.",
      tier: "free",
      category: "Corporate",
      linesExplanation: "Lines 3-18 handle the top contact deck. Lines 20-45 render navigation drawer anchors.",
      code: `import React, { useState } from "react";

export function DoubleDeckNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-slate-900 border-b border-slate-800 text-slate-350 text-[11px]">
      {/* Upper Info Deck */}
      <div className="border-b border-slate-800/80 px-4 py-1.5 flex justify-between items-center max-w-7xl mx-auto">
        <span>Support: help@agency.com</span>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white">Twitter</a>
          <a href="#" className="hover:text-white">Github</a>
        </div>
      </div>
      {/* Lower Nav Deck */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between text-white">
        <span className="font-bold text-sm bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">CorporatePro</span>
        <div className="hidden md:flex gap-6 text-xs font-medium text-slate-300">
          <a href="#" className="hover:text-cyan-400">Services</a>
          <a href="#" className="hover:text-cyan-400">Showcase</a>
          <a href="#" className="hover:text-cyan-400">Careers</a>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden text-slate-300">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </nav>
  );
}`
    },
    {
      id: "nav-3",
      name: "Centered Logo Navbar",
      desc: "Symmetrical balanced header displaying branding emblem centered with inline navigation on sides.",
      tier: "premium",
      category: "Branding",
      linesExplanation: "Lines 10-25 place branding logo absolute center. Uses split menu list arrays.",
      code: `import React from "react";

export function CenteredLogoNavbar() {
  return (
    <nav className="w-full bg-white border-b border-slate-100 py-4 px-4 text-slate-800 shadow-sm">
      <div className="max-w-7xl mx-auto grid grid-cols-3 items-center relative">
        <div className="flex gap-5 text-xs font-semibold">
          <a href="#" className="hover:text-indigo-600 transition-colors">Products</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">About</a>
        </div>
        <div className="text-center">
          <span className="font-extrabold text-lg text-slate-950 tracking-wider">AETHER</span>
        </div>
        <div className="flex justify-end gap-5 text-xs font-semibold">
          <a href="#" className="hover:text-indigo-600 transition-colors">Blog</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">Contact</a>
        </div>
      </div>
    </nav>
  );
}`
    },
    {
      id: "nav-4",
      name: "Dashboard Search Console",
      desc: "Dashboard navigation bar with inline search bars, notification alerts, and click avatar profile overlays.",
      tier: "premium",
      category: "Admin Console",
      linesExplanation: "Lines 8-16 render absolute search indicators. Lines 24-42 manage avatar profile open dropdowns.",
      code: `import React, { useState } from "react";

export function DashboardSearchConsole() {
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <nav className="w-full bg-slate-950 text-white border-b border-slate-900 px-6 py-2.5 flex items-center justify-between">
      <div className="relative w-48">
        <input type="text" placeholder="Search..." className="w-full bg-slate-900 border border-slate-800 text-[10px] pl-8 pr-3 py-1.5 rounded-lg text-white" />
      </div>
      <div className="flex items-center gap-3">
        <button className="relative p-1.5 text-slate-400 hover:text-white rounded-lg">
          <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-500 rounded-full" />
          🔔
        </button>
        <button onClick={() => setProfileOpen(!profileOpen)} className="w-7.5 h-7.5 rounded-full overflow-hidden border border-slate-700">
          <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" className="w-full h-full object-cover" />
        </button>
      </div>
    </nav>
  );
}`
    },
    {
      id: "nav-5",
      name: "Megamenu Category Grid",
      desc: "Rich mega-dropdown navigation bar rendering categories lists dynamically inside popover hover cards.",
      tier: "premium",
      category: "Mega Menu",
      linesExplanation: "Lines 12-32 manage popup grid layout models using relative trigger positioning.",
      code: `import React, { useState } from "react";

export function MegamenuCategoryGrid() {
  const [show, setShow] = useState(false);

  return (
    <nav className="w-full bg-white py-3 px-4 border-b border-slate-200 text-slate-900">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <span className="font-bold text-sm text-slate-950">MegaPortal</span>
        <div className="flex gap-6 text-xs font-semibold">
          <span onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)} className="cursor-pointer py-1 relative">
            Categories
            {show && (
              <div className="absolute top-full left-0 w-80 bg-white border border-slate-200 shadow-2xl p-4 grid grid-cols-2 gap-3 rounded-xl z-50">
                <div className="hover:bg-slate-50 p-2 rounded">
                  <h6 className="font-bold text-[10px] text-blue-600">Dev Kits</h6>
                  <p className="text-[8px] text-slate-500">React layout templates.</p>
                </div>
              </div>
            )}
          </span>
        </div>
      </div>
    </nav>
  );
}`
    },
    {
      id: "nav-6",
      name: "Floating Glass Pill Navbar",
      desc: "Futuristic floating pill card shaped navigation using glassmorphism and subtle margins overlay.",
      tier: "premium",
      category: "Glassmorphic",
      linesExplanation: "Lines 5-20 configure container dimensions with fixed width margins and backdrop filters.",
      code: `import React from "react";

export function FloatingGlassPillNavbar() {
  return (
    <div className="w-full py-4 flex justify-center bg-slate-950">
      <nav className="w-11/12 max-w-4xl py-3 px-6 bg-slate-900/75 border border-slate-800 text-white rounded-full flex justify-between items-center backdrop-blur-md">
        <span className="font-bold text-sm">GlassPill</span>
        <div className="flex gap-5 text-xs text-slate-400 font-medium">
          <span className="hover:text-white cursor-pointer">Specs</span>
          <span className="hover:text-white cursor-pointer">Pricing</span>
        </div>
      </nav>
    </div>
  );
}`
    },
    {
      id: "nav-7",
      name: "E-Commerce Shopping Bar",
      desc: "Retail structured header showing product filter arrays, item counters, and active cart drawer linkages.",
      tier: "premium",
      category: "Shop System",
      linesExplanation: "Lines 12-18 display shop checkout cart indices. Inline SVG represents active bags.",
      code: `import React from "react";

export function ECommerceShoppingBar() {
  return (
    <nav className="w-full bg-white border-b border-slate-200 py-3.5 px-4 text-slate-900">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <span className="font-extrabold text-sm tracking-wide">SHOPSY</span>
        <div className="flex items-center gap-4 text-xs font-semibold">
          <span className="cursor-pointer hover:text-blue-600">Store</span>
          <span className="flex items-center gap-1 bg-slate-100 px-3 py-1.5 rounded-full">
            🛒 <span>0</span>
          </span>
        </div>
      </div>
    </nav>
  );
}`
    },
    {
      id: "nav-8",
      name: "Blog Article Reading Bar",
      desc: "Minimalist layout with a reading progress line indicator on the bottom edge of the sticky bar.",
      tier: "premium",
      category: "Blog / Publishing",
      linesExplanation: "Lines 6-12 render progress bar indicators utilizing window scroll event hooks.",
      code: `import React, { useState, useEffect } from "react";

export function BlogArticleReadingBar() {
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScroll((winScroll / height) * 100);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="sticky top-0 w-full bg-slate-900 border-b border-slate-800 text-white z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <span className="font-bold text-xs">Reader Mode</span>
      </div>
      <div style={{ width: \`\${scroll}%\` }} className="h-1 bg-cyan-400 transition-all duration-100" />
    </nav>
  );
}`
    },
    {
      id: "nav-9",
      name: "Collapsible Vertical Sidebar",
      desc: "Side navigation bar rendering menu anchors vertically, featuring state expand variables.",
      tier: "premium",
      category: "Vertical Menu",
      linesExplanation: "Lines 4-15 define full height layout wrappers. Controls margins when collapsed.",
      code: `import React, { useState } from "react";

export function CollapsibleVerticalSidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex bg-slate-950 text-white min-h-[220px]">
      <aside className={\`\${collapsed ? "w-14" : "w-48"} bg-slate-900 border-r border-slate-800 p-3.5 flex flex-col justify-between transition-all\`}>
        <div className="space-y-4">
          <button onClick={() => setCollapsed(!collapsed)} className="p-1 hover:bg-slate-800 rounded">📂</button>
          {!collapsed && <span className="block font-bold text-xs">Console Nav</span>}
        </div>
      </aside>
    </div>
  );
}`
    },
    {
      id: "nav-10",
      name: "Action CTA Overlay Navbar",
      desc: "Tech landing navigation bar featuring complex glowing border gradient CTA hover buttons.",
      tier: "premium",
      category: "Tech SaaS",
      linesExplanation: "Lines 15-22 configure relative container states for gradient animated CTA triggers.",
      code: `import React from "react";

export function ActionCtaOverlayNavbar() {
  return (
    <nav className="w-full bg-slate-950 border-b border-slate-900 py-4 px-6 text-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <span className="font-bold text-base tracking-wide bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">TechCore</span>
        <button className="relative group overflow-hidden px-4 py-2 rounded bg-gradient-to-r from-purple-500 to-pink-500 font-bold text-[10px] uppercase">
          Launch App
        </button>
      </div>
    </nav>
  );
}`
    }
  ];

  // List of 10 Footers with their classifications and structures
  const FOOTERS = [
    {
      id: "foot-1",
      name: "Simple Copyright Footer",
      desc: "Minimalist footer structure rendering copyright details inline with social anchor tags.",
      tier: "free",
      category: "Minimalist",
      linesExplanation: "Lines 4-15 render simple flex container layout rows. Aligns center on mobile grids.",
      code: `import React from "react";

export function SimpleCopyrightFooter() {
  return (
    <footer className="w-full bg-white border-t border-slate-200 py-6 px-4 text-slate-500 text-xs">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
        <span>&copy; 2026 BrandName. All rights reserved.</span>
        <div className="flex gap-4">
          <a href="#" className="hover:text-slate-800">Privacy</a>
          <a href="#" className="hover:text-slate-800">Terms</a>
        </div>
      </div>
    </footer>
  );
}`
    },
    {
      id: "foot-2",
      name: "Three-Column Links Footer",
      desc: "Clean structured links grid footer displaying category headers with list links.",
      tier: "free",
      category: "Corporate",
      linesExplanation: "Lines 6-30 organize grid layout tables using standard flex lists.",
      code: `import React from "react";

export function ThreeColumnLinksFooter() {
  return (
    <footer className="w-full bg-slate-900 border-t border-slate-800 py-10 px-6 text-slate-400 text-[11px]">
      <div className="max-w-7xl mx-auto grid grid-cols-3 gap-8">
        <div>
          <h5 className="text-white font-bold text-xs uppercase mb-3">Product</h5>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Features</a></li>
            <li><a href="#" className="hover:text-white">Pricing</a></li>
          </ul>
        </div>
        <div>
          <h5 className="text-white font-bold text-xs uppercase mb-3">Company</h5>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">About Us</a></li>
            <li><a href="#" className="hover:text-white">Careers</a></li>
          </ul>
        </div>
        <div>
          <h5 className="text-white font-bold text-xs uppercase mb-3">Legal</h5>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Privacy</a></li>
            <li><a href="#" className="hover:text-white">Terms</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}`
    },
    {
      id: "foot-3",
      name: "Newsletter Focus Footer",
      desc: "SaaS layout prioritizing newsletter subscription inputs with links split lists below.",
      tier: "premium",
      category: "Marketing",
      linesExplanation: "Lines 5-18 configure email submit form elements. Inline flex groups submit CTA button.",
      code: `import React from "react";

export function NewsletterFocusFooter() {
  return (
    <footer className="w-full bg-slate-950 border-t border-slate-900 py-12 px-6 text-white text-xs">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-start gap-8 border-b border-slate-850 pb-8 mb-8">
        <div>
          <h4 className="font-bold text-sm">Join our newsletter</h4>
          <p className="text-slate-450 mt-1 text-[11px]">Get weekly updates on new UI releases.</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <input type="email" placeholder="Email" className="bg-slate-900 border border-slate-800 px-3 py-2 rounded-lg text-xs" />
          <button className="px-4 py-2 bg-blue-600 rounded-lg text-white font-semibold">Subscribe</button>
        </div>
      </div>
    </footer>
  );
}`
    },
    {
      id: "foot-4",
      name: "Large Megamenu Footer",
      desc: "5-column grid index displaying logo descriptions, products, resources, company, and legal parameters.",
      tier: "premium",
      category: "Enterprise",
      linesExplanation: "Lines 12-45 arrange columns dynamically using responsive grid spacing rules.",
      code: `import React from "react";

export function LargeMegamenuFooter() {
  return (
    <footer className="w-full bg-white border-t border-slate-200 py-14 px-8 text-slate-500 text-xs">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-8">
        <div className="col-span-2">
          <span className="font-bold text-slate-900 text-sm">EnterprisePortal</span>
          <p className="mt-2 text-slate-450 text-[11px] leading-relaxed">Comprehensive development systems designed for builders.</p>
        </div>
        <div>
          <h6 className="font-bold text-slate-850 uppercase text-[10px]">Products</h6>
        </div>
        <div>
          <h6 className="font-bold text-slate-850 uppercase text-[10px]">Resources</h6>
        </div>
        <div>
          <h6 className="font-bold text-slate-850 uppercase text-[10px]">Company</h6>
        </div>
      </div>
    </footer>
  );
}`
    },
    {
      id: "foot-5",
      name: "Centered Pill Footer",
      desc: "Pill shaped footer layout aligning logo, links lists, and contact options inside centered containers.",
      tier: "premium",
      category: "Branding",
      linesExplanation: "Lines 8-22 frame container constraints using centered alignment grids.",
      code: `import React from "react";

export function CenteredPillFooter() {
  return (
    <footer className="w-full bg-slate-900 py-8 px-4 flex justify-center border-t border-slate-800 text-[11px]">
      <div className="w-11/12 max-w-4xl py-6 bg-slate-950 border border-slate-850 rounded-3xl text-center space-y-4 text-slate-400">
        <span className="font-extrabold text-white">LOGO</span>
        <div className="flex justify-center gap-6 text-xs">
          <a href="#" className="hover:text-white">Overview</a>
          <a href="#" className="hover:text-white">Specs</a>
        </div>
      </div>
    </footer>
  );
}`
    },
    {
      id: "foot-6",
      name: "Social Feed Grid Footer",
      desc: "Multi-layered corporate footer embedding social link vectors and platform active status badges.",
      tier: "premium",
      category: "Social Integration",
      linesExplanation: "Lines 6-15 render live server status indicators. Social link classes handle micro-hovers.",
      code: `import React from "react";

export function SocialFeedGridFooter() {
  return (
    <footer className="w-full bg-slate-950 border-t border-slate-900 py-10 px-6 text-slate-450 text-xs">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span>All systems operational</span>
        </div>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white">Discord</a>
          <a href="#" className="hover:text-white">YouTube</a>
        </div>
      </div>
    </footer>
  );
}`
    },
    {
      id: "foot-7",
      name: "Location Contact Footer",
      desc: "Corporate footer layout displaying map coordinates, addresses details, and business hours grids.",
      tier: "premium",
      category: "Corporate Address",
      linesExplanation: "Lines 8-28 structure text blocks. Contact icons alignment uses grid gaps.",
      code: `import React from "react";

export function LocationContactFooter() {
  return (
    <footer className="w-full bg-white border-t border-slate-200 py-12 px-6 text-slate-600 text-xs">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h5 className="font-bold text-slate-850 uppercase text-[10px] mb-3">Headquarters</h5>
          <p>123 Design Blvd, Suite 100</p>
          <p>San Francisco, CA 94103</p>
        </div>
      </div>
    </footer>
  );
}`
    },
    {
      id: "foot-8",
      name: "E-Commerce Checkout Footer",
      desc: "Shop footer displaying columns lists alongside payment portal SVGs and checkout protection badges.",
      tier: "premium",
      category: "Shop System",
      linesExplanation: "Lines 12-25 render list array badges representing active credit gateways.",
      code: `import React from "react";

export function ECommerceCheckoutFooter() {
  return (
    <footer className="w-full bg-slate-900 border-t border-slate-800 py-10 px-6 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <span>Secured Checkout Protection</span>
        <div className="flex gap-2">
          <span className="bg-slate-950 px-2.5 py-1 rounded border border-slate-800 font-bold text-[8px] text-white">VISA</span>
          <span className="bg-slate-950 px-2.5 py-1 rounded border border-slate-800 font-bold text-[8px] text-white">MASTERCARD</span>
        </div>
      </div>
    </footer>
  );
}`
    },
    {
      id: "foot-9",
      name: "Tech SaaS Glowing Footer",
      desc: "Tech theme layout using absolute radial glows, newsletter inputs, and floating layout cards.",
      tier: "premium",
      category: "Tech SaaS",
      linesExplanation: "Lines 6-15 render radial-gradients backgrounds. Integrates email form submit tags.",
      code: `import React from "react";

export function TechSaaSGlowingFooter() {
  return (
    <footer className="w-full bg-slate-950 border-t border-slate-900 py-16 px-6 text-white text-xs relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(168,85,247,0.06),transparent_60%)]" />
      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
        <h4 className="font-extrabold text-base tracking-wide bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Powering modern SaaS design</h4>
      </div>
    </footer>
  );
}`
    },
    {
      id: "foot-10",
      name: "Corporate Partner Banner Footer",
      desc: "Multi-layered corporate footer displaying brand carousel sliders on top deck with link lists below.",
      tier: "premium",
      category: "Enterprise Partner",
      linesExplanation: "Lines 4-15 handle top deck marquee scroll tags. Lines 18-35 arrange standard link lists.",
      code: `import React from "react";

export function CorporatePartnerBannerFooter() {
  return (
    <footer className="w-full bg-white border-t border-slate-200 py-12 px-6 text-slate-500 text-xs">
      <div className="max-w-7xl mx-auto border-b border-slate-100 pb-8 mb-8 flex justify-around items-center opacity-40">
        <span className="font-bold text-[10px] uppercase">Google</span>
        <span className="font-bold text-[10px] uppercase">Netflix</span>
      </div>
    </footer>
  );
}`
    }
  ];

  const activeList = activeSection === "navbar" ? NAVBARS : FOOTERS;
  const activeItem = activeList[activeItemIndex] || activeList[0];

  const handleCopyCode = () => {
    if (activeItem.tier === "premium" && !isPremium) return;
    navigator.clipboard.writeText(activeItem.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const codeLines = activeItem.code.trim().split("\n");
  const visibleLimit = Math.ceil(codeLines.length * 0.15); // 15% visible
  const visibleCode = codeLines.slice(0, visibleLimit).join("\n");
  const hiddenCode = codeLines.slice(visibleLimit).join("\n");

  return (
    <div
      className="min-h-screen py-10 px-4 md:px-8 transition-colors duration-500 bg-[var(--color-theme-bg)] text-[var(--color-theme-text)]"
    >

      <div className="max-w-6xl mx-auto z-10 relative">
        
        {/* Top Control Bar: User Simulator & Language Selector */}
        <div className="mb-10 p-5 rounded border flex flex-col md:flex-row items-center justify-between gap-6 bg-[var(--color-theme-surface)] border-[var(--color-theme-border)]">
          
          {/* Simulation status */}
          <div className="flex items-center gap-4">
            <div className={`p-2.5 rounded ${isPremium ? "bg-amber-500/10 border-amber-500/20 text-amber-500" : "bg-[var(--color-theme-primary)]/10 border border-[var(--color-theme-primary)]/20 text-[var(--color-theme-primary)]"} border`}>
              {isPremium ? (
                <svg className="w-5.5 h-5.5 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138z" />
                </svg>
              ) : (
                <svg className="w-5.5 h-5.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              )}
            </div>
            <div className="text-left">
              <div className="flex items-center gap-2">
                <h4 className={`font-extrabold text-sm ${textTheme}`}>{t.simUser}</h4>
                <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                  isPremium ? "bg-amber-500/20 text-amber-500 border border-amber-500/30" : "bg-[var(--color-theme-primary)]/20 text-[var(--color-theme-primary)] border border-[var(--color-theme-primary)]/30"
                }`}>
                  {isPremium ? t.premiumTier : t.freeTier}
                </span>
              </div>
              <p className={`text-xs ${isLight ? "text-slate-500" : "text-slate-400"} mt-1`}>
                {isPremium ? "Simulation active: Full copy access and no locks." : "Free preview active: premium components show 15% code."}
              </p>
            </div>
          </div>

          {/* Controls: Premium toggle */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={togglePremium}
              className={`font-bold px-4 py-2.5 rounded text-xs uppercase tracking-wider transition-colors shrink-0 cursor-pointer ${
                isPremium 
                  ? "bg-slate-800 text-white hover:bg-slate-700 border border-slate-700" 
                  : "bg-amber-500 hover:bg-amber-600 text-slate-955"
              }`}
            >
              {isPremium ? t.simFree : t.simPremium}
            </button>
          </div>

        </div>

        {/* Page Header info */}
        <div className="text-center mb-10">
          <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full bg-[var(--color-theme-surface)] border border-[var(--color-theme-border)] text-[var(--color-theme-text-muted)] mb-3">
            {t.navHeader}
          </span>
          <h1 className={`text-3xl md:text-4xl font-extrabold tracking-tight ${textTheme}`}>
            {t.title}
          </h1>
          <p className={`mt-3 ${isLight ? "text-slate-550" : "text-slate-400"} text-xs md:text-sm max-w-xl mx-auto leading-relaxed`}>
            {t.subtitle}
          </p>
        </div>

        {/* Structures Workspace: Sidebar select list & Visual workspace preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Sidebar List of 20 Structures */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex gap-1 bg-[var(--color-theme-surface)] p-1 rounded border border-[var(--color-theme-border)]">
              <button
                onClick={() => setActiveSection("navbar")}
                className={`flex-1 py-2 rounded text-xs font-bold transition-colors uppercase tracking-wider cursor-pointer ${
                  activeSection === "navbar" ? "bg-[var(--color-theme-primary)] text-white font-extrabold shadow" : "text-[var(--color-theme-text-muted)] hover:text-[var(--color-theme-text)]"
                }`}
              >
                {t.navbarSection}
              </button>
              <button
                onClick={() => setActiveSection("footer")}
                className={`flex-1 py-2 rounded text-xs font-bold transition-colors uppercase tracking-wider cursor-pointer ${
                  activeSection === "footer" ? "bg-[var(--color-theme-primary)] text-white font-extrabold shadow" : "text-[var(--color-theme-text-muted)] hover:text-[var(--color-theme-text)]"
                }`}
              >
                {t.footerSection}
              </button>
            </div>

            {/* List entries */}
            <div className={`p-4 rounded border overflow-y-auto max-h-[480px] scrollbar-thin text-left space-y-2.5 ${bgCardTheme}`}>
              <h4 className="text-xs font-bold uppercase tracking-wider mb-4 text-[var(--color-theme-text-muted)]">
                {activeSection === "navbar" ? t.navbarsHeader : t.footersHeader}
              </h4>
              
              {activeList.map((item, index) => {
                const isItemFree = item.tier === "free";
                const isSelected = activeItemIndex === index;

                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveItemIndex(index)}
                    className={`w-full p-3.5 rounded border transition-colors text-left flex flex-col gap-1 cursor-pointer ${
                      isSelected 
                        ? "bg-[var(--color-theme-primary)]/10 border-[var(--color-theme-primary)] text-[var(--color-theme-primary)] font-bold"
                        : "bg-[var(--color-theme-surface)] border-[var(--color-theme-border)] text-[var(--color-theme-text-muted)] hover:text-[var(--color-theme-text)] hover:border-[var(--color-theme-primary)]/35"
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <span className="font-black text-[13.5px] leading-tight tracking-tight text-[var(--color-theme-text)]">{index + 1}. {t.items?.[item.id]?.name || item.name}</span>
                      <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded border shrink-0 ${
                        isItemFree 
                          ? "bg-green-500/15 text-green-400 border-green-500/20" 
                          : "bg-amber-500/15 text-amber-505 border-amber-500/20"
                      }`}>
                        {isItemFree ? t.freeBadge : "Pro"}
                      </span>
                    </div>
                    <span className="text-[11.5px] leading-relaxed opacity-75 font-normal line-clamp-2">{t.items?.[item.id]?.desc || item.desc}</span>
                  </button>
                );
              })}
            </div>

            {/* Side explanations guide */}
            <div className={`p-5 rounded border text-left ${bgCardTheme}`}>
              <h4 className="text-xs font-bold text-[var(--color-theme-text)] mb-2">{t.docsGuide}</h4>
              <p className="text-[10px] text-[var(--color-theme-text-muted)] mb-4">
                {t.walkthroughLabel}
              </p>
              <div className="p-3 rounded border bg-[var(--color-theme-bg)] border-[var(--color-theme-border)]">
                <span className="text-[9px] font-bold text-[var(--color-theme-primary)] uppercase tracking-wider">{t.linesDetail}</span>
                <p className="text-[10px] text-[var(--color-theme-text-muted)] mt-1.5 leading-relaxed">{t.items?.[activeItem.id]?.linesExplanation || activeItem.linesExplanation}</p>
              </div>
            </div>
          </div>

          {/* Right Main Preview/Code Area */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Component Board */}
            <div className={`rounded border overflow-hidden ${bgCardTheme}`}>
              
              {/* Tab Header Controls */}
              <div className={`px-6 py-4 flex items-center justify-between border-b ${
                isLight ? "bg-slate-100/70 border-slate-200" : "bg-slate-950/70 border-slate-850"
              }`}>
                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveTab("preview")}
                    className={`px-3.5 py-2 rounded text-xs font-bold transition-colors cursor-pointer ${
                      activeTab === "preview" 
                        ? "bg-[#563d7c] text-white border border-[#563d7c]" 
                        : "text-slate-555 hover:text-slate-805 dark:text-slate-400 dark:hover:text-white"
                    }`}
                  >
                    {t.previewTab}
                  </button>
                  <button
                    onClick={() => setActiveTab("code")}
                    className={`px-3.5 py-2 rounded text-xs font-bold transition-colors cursor-pointer ${
                      activeTab === "code" 
                        ? "bg-[#563d7c] text-white border border-[#563d7c]" 
                        : "text-slate-555 hover:text-slate-805 dark:text-slate-400 dark:hover:text-white"
                    }`}
                  >
                    {t.codeTab}
                  </button>
                </div>
                
                {activeTab === "code" && (
                  <button
                    onClick={handleCopyCode}
                    disabled={activeItem.tier === "premium" && !isPremium}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-extrabold uppercase transition-all duration-200 cursor-pointer ${
                      (activeItem.tier === "premium" && !isPremium) 
                        ? "bg-slate-800/30 text-slate-500 cursor-not-allowed border border-slate-850" 
                        : copied 
                          ? "bg-green-500/10 text-green-400 border border-green-500/30" 
                          : "bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 border border-indigo-500/20"
                    }`}
                  >
                    {copied ? (
                      <>
                        <svg className="w-3.5 h-3.5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        {t.copied}
                      </>
                    ) : (
                      <>
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                        </svg>
                        {t.copyBtn}
                      </>
                    )}
                  </button>
                )}
              </div>

              {/* Display Canvas */}
              <div className="p-6">
                
                {activeTab === "preview" ? (
                  /* LIVE DEVICE VIEW CONTAINER */
                  <div className="border border-slate-850 rounded overflow-visible bg-slate-950 text-slate-900 font-sans p-6 min-h-[220px] flex items-center justify-center relative">
                    
                    {/* Visual Preview Gated Lock screen (only for preview locked elements - wait, request states to see preview but lock code is better, but let's make it fully unlocked visually, and just show premium badge, or let them see preview and only gate the copy code. This is very motivating!) */}
                    <div className="w-full relative">
                      
                      {/* Dynamic simulation of Navbar/Footer lists */}
                      {activeSection === "navbar" ? (
                        /* Simulated Navbar visual rendering depending on activeItemIndex */
                        <div className="w-full select-none text-[11px] font-sans">
                          
                          {/* NAV 1: Simple Clean Navbar */}
                          {activeItemIndex === 0 && (
                            <nav className="w-full bg-white border border-slate-200 py-3.5 px-4 rounded-xl flex items-center justify-between text-slate-800 shadow">
                              <span className="font-extrabold text-slate-950">BrandLogo</span>
                              <div className="flex gap-5 text-slate-500 font-semibold text-[10px]">
                                <span>{t.home}</span>
                                <span>{t.features}</span>
                                <span>{t.pricing}</span>
                              </div>
                              <button className="px-3.5 py-1.5 bg-slate-950 text-white font-bold text-[9px] uppercase rounded">{t.login}</button>
                            </nav>
                          )}

                          {/* NAV 2: Double Deck Navbar */}
                          {activeItemIndex === 1 && (
                            <nav className="w-full bg-slate-900 text-slate-350 border border-slate-850 rounded-xl overflow-hidden shadow">
                              <div className="bg-slate-950/80 px-4 py-1.5 flex justify-between items-center text-[9px] border-b border-slate-850/60">
                                <span>Support: help@agency.com</span>
                                <span>Twitter</span>
                              </div>
                              <div className="px-4 py-3 flex items-center justify-between text-white">
                                <span className="font-extrabold text-cyan-400 text-xs">CorporatePro</span>
                                <div className="flex gap-5 text-slate-400 font-medium text-[10px]">
                                  <span>{t.features}</span>
                                  <span>{t.company}</span>
                                  <span>{t.contact}</span>
                                </div>
                              </div>
                            </nav>
                          )}

                          {/* NAV 3: Centered Logo Navbar */}
                          {activeItemIndex === 2 && (
                            <nav className="w-full bg-white border border-slate-200 py-3.5 px-4 rounded-xl shadow grid grid-cols-3 items-center text-slate-800">
                              <div className="flex gap-4 text-[10px] font-semibold text-slate-500">
                                <span>{t.products}</span>
                                <span>{t.company}</span>
                              </div>
                              <span className="font-black text-center text-slate-950 tracking-wider text-xs">AETHER</span>
                              <div className="flex justify-end gap-4 text-[10px] font-semibold text-slate-500">
                                <span>Blog</span>
                                <span>{t.contact}</span>
                              </div>
                            </nav>
                          )}

                          {/* NAV 4: Dashboard Search Console */}
                          {activeItemIndex === 3 && (
                            <nav className="w-full bg-slate-900 border border-slate-800 text-white py-2.5 px-4 rounded-xl flex items-center justify-between shadow-lg">
                              <div className="relative w-36">
                                <input type="text" disabled placeholder={t.searchPlaceholder} className="w-full bg-slate-950 border border-slate-850 text-[9px] pl-7 py-1 rounded text-white" />
                                <span className="absolute left-2 top-1.5 text-slate-500 text-[8px]">🔍</span>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="relative text-xs cursor-pointer">
                                  <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-red-500 rounded-full" />
                                  🔔
                                </span>
                                <button onClick={() => setSimDropdownOpen(!simDropdownOpen)} className="w-7 h-7 rounded-full overflow-hidden border border-slate-700">
                                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" className="w-full h-full object-cover" />
                                </button>
                                {simDropdownOpen && (
                                  <div className="absolute right-6 mt-28 w-28 bg-slate-950 border border-slate-850 p-2 rounded-lg text-left text-[9px] space-y-1 shadow-2xl z-50">
                                    <span className="block px-2 py-1 rounded hover:bg-slate-900 cursor-pointer">Profile</span>
                                    <span className="block px-2 py-1 rounded hover:bg-slate-900 cursor-pointer">Settings</span>
                                  </div>
                                )}
                              </div>
                            </nav>
                          )}

                          {/* NAV 5: Megamenu Category Grid */}
                          {activeItemIndex === 4 && (
                            <nav className="w-full bg-white border border-slate-200 py-3.5 px-4 rounded-xl shadow text-slate-900">
                              <div className="flex items-center justify-between">
                                <span className="font-bold text-slate-950">MegaPortal</span>
                                <div className="flex gap-5 text-[10px] font-semibold text-slate-500">
                                  <span 
                                    onClick={() => setSimMegamenuOpen(!simMegamenuOpen)} 
                                    className="cursor-pointer flex items-center gap-0.5 text-blue-600 font-bold"
                                  >
                                    Categories ▼
                                  </span>
                                  <span>{t.pricing}</span>
                                </div>
                              </div>
                              {simMegamenuOpen && (
                                <div className="absolute left-6 right-6 mt-3 bg-white border border-slate-200 p-3.5 rounded-xl shadow-2xl grid grid-cols-2 gap-2 text-left z-50">
                                  <div className="p-2 bg-blue-50/40 rounded-lg">
                                    <h6 className="font-bold text-[9px] text-blue-600">⚡ Developer Kits</h6>
                                    <p className="text-[8px] text-slate-500 mt-0.5">Pre-styled template layouts.</p>
                                  </div>
                                  <div className="p-2 bg-purple-50/40 rounded-lg">
                                    <h6 className="font-bold text-[9px] text-purple-600">🎨 Icons Pack</h6>
                                    <p className="text-[8px] text-slate-500 mt-0.5">Vector customizable shapes.</p>
                                  </div>
                                </div>
                              )}
                            </nav>
                          )}

                          {/* NAV 6: Floating Glass Pill Navbar */}
                          {activeItemIndex === 5 && (
                            <nav className="w-full py-2.5 px-5 bg-slate-900/80 border border-slate-800 text-white rounded-full flex justify-between items-center backdrop-blur-md shadow-lg">
                              <span className="font-bold text-xs">GlassPill</span>
                              <div className="flex gap-4 text-[10px] text-slate-450 font-medium">
                                <span>Overview</span>
                                <span>Pricing</span>
                              </div>
                            </nav>
                          )}

                          {/* NAV 7: E-Commerce Shopping Bar */}
                          {activeItemIndex === 6 && (
                            <nav className="w-full bg-white border border-slate-200 py-3 px-4 rounded-xl flex items-center justify-between text-slate-900 shadow">
                              <span className="font-extrabold tracking-wide text-xs">SHOPSY</span>
                              <div className="flex gap-4 text-[10px] font-semibold text-slate-500 items-center">
                                <span>Store</span>
                                <span className="bg-slate-100 px-2.5 py-1 rounded-full text-slate-800">🛒 0</span>
                              </div>
                            </nav>
                          )}

                          {/* NAV 8: Blog Article Reading Bar */}
                          {activeItemIndex === 7 && (
                            <nav className="w-full bg-slate-900 text-white rounded-xl overflow-hidden border border-slate-800 shadow">
                              <div className="px-4 py-3 flex justify-between items-center">
                                <span className="font-bold text-[10px]">Reader Mode</span>
                                <span className="text-[9px] text-cyan-400 animate-pulse">● Live Progress</span>
                              </div>
                              <div className="w-2/3 h-1 bg-cyan-400" />
                            </nav>
                          )}

                          {/* NAV 9: Collapsible Vertical Sidebar */}
                          {activeItemIndex === 8 && (
                            <div className="w-full bg-slate-950 border border-slate-850 p-2.5 rounded-xl flex gap-3 text-white">
                              <aside className="w-32 bg-slate-900 border border-slate-800 p-2 rounded-lg flex flex-col gap-3 text-left">
                                <span className="text-[8px] bg-slate-950 border border-slate-800 p-1 rounded font-bold">📂 Console Nav</span>
                                <div className="flex flex-col gap-2 text-[9px] text-slate-450 font-medium">
                                  <span className="text-white">Dashboard</span>
                                  <span>Analytics</span>
                                </div>
                              </aside>
                              <div className="flex-1 flex items-center justify-center text-slate-500 text-[10px]">
                                [Sidebar Content Area]
                              </div>
                            </div>
                          )}

                          {/* NAV 10: Action CTA Overlay Navbar */}
                          {activeItemIndex === 9 && (
                            <nav className="w-full bg-slate-950 border border-slate-850 py-3 px-4 rounded-xl flex items-center justify-between text-white shadow-xl">
                              <span className="font-bold text-xs bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">TechCore</span>
                              <button className="px-3.5 py-1.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-[9px] uppercase rounded">Launch App</button>
                            </nav>
                          )}

                        </div>
                      ) : (
                        /* Simulated Footer visual rendering depending on activeItemIndex */
                        <div className="w-full select-none text-[11px] font-sans text-slate-500">
                          
                          {/* FOOTER 1: Simple Copyright Footer */}
                          {activeItemIndex === 0 && (
                            <footer className="w-full bg-white border border-slate-200 py-5 px-4 rounded-xl flex flex-col sm:flex-row justify-between items-center gap-2 shadow">
                              <span className="text-[10px]">&copy; 2026 BrandName. {t.rightsReserved}</span>
                              <div className="flex gap-4 text-[9.5px]">
                                <span>Privacy</span>
                                <span>Terms</span>
                              </div>
                            </footer>
                          )}

                          {/* FOOTER 2: Three-Column Links Footer */}
                          {activeItemIndex === 1 && (
                            <footer className="w-full bg-slate-900 text-slate-400 border border-slate-850 py-6 px-5 rounded-xl grid grid-cols-3 gap-4 shadow text-left">
                              <div>
                                <h5 className="text-white font-bold text-[9px] uppercase mb-1.5">{t.products}</h5>
                                <div className="flex flex-col gap-1 text-[8.5px]">
                                  <span>{t.features}</span>
                                  <span>{t.pricing}</span>
                                </div>
                              </div>
                              <div>
                                <h5 className="text-white font-bold text-[9px] uppercase mb-1.5">{t.company}</h5>
                                <div className="flex flex-col gap-1 text-[8.5px]">
                                  <span>About</span>
                                  <span>Careers</span>
                                </div>
                              </div>
                              <div>
                                <h5 className="text-white font-bold text-[9px] uppercase mb-1.5">{t.legal}</h5>
                                <div className="flex flex-col gap-1 text-[8.5px]">
                                  <span>Privacy</span>
                                  <span>Terms</span>
                                </div>
                              </div>
                            </footer>
                          )}

                          {/* FOOTER 3: Newsletter Focus Footer */}
                          {activeItemIndex === 2 && (
                            <footer className="w-full bg-slate-950 text-slate-400 border border-slate-850 py-6 px-5 rounded-xl flex flex-col gap-4 text-left shadow-lg">
                              <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                                <div>
                                  <h5 className="text-white font-bold text-[10px]">{t.subscribe}</h5>
                                  <p className="text-[8.5px] text-slate-500 mt-0.5">{t.newsletterText}</p>
                                </div>
                                <div className="flex gap-1.5 w-full sm:w-auto">
                                  <input type="text" disabled placeholder="you@domain.com" className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1 text-[8.5px] w-full" />
                                  <button className="bg-blue-600 text-white px-3.5 py-1 rounded text-[8.5px] font-bold">{t.subscribe}</button>
                                </div>
                              </div>
                            </footer>
                          )}

                          {/* FOOTER 4: Large Megamenu Footer */}
                          {activeItemIndex === 3 && (
                            <footer className="w-full bg-white border border-slate-200 py-6 px-5 rounded-xl shadow grid grid-cols-4 gap-4 text-left text-[9px]">
                              <div className="col-span-2">
                                <span className="font-bold text-slate-900">EnterprisePortal</span>
                                <p className="text-[8px] text-slate-450 mt-1 leading-snug">Design assets built for developers.</p>
                              </div>
                              <div>
                                <span className="font-bold text-slate-800">{t.products}</span>
                              </div>
                              <div>
                                <span className="font-bold text-slate-800">{t.company}</span>
                              </div>
                            </footer>
                          )}

                          {/* FOOTER 5: Centered Pill Footer */}
                          {activeItemIndex === 4 && (
                            <footer className="w-full bg-slate-900 border border-slate-800 py-5 px-4 rounded-xl flex justify-center shadow">
                              <div className="w-10/12 bg-slate-950 border border-slate-800 py-3.5 rounded-2xl text-center space-y-2">
                                <span className="font-bold text-[10px] text-white">LOGO</span>
                                <div className="flex justify-center gap-4 text-[9px]">
                                  <span>Overview</span>
                                  <span>Specs</span>
                                </div>
                              </div>
                            </footer>
                          )}

                          {/* FOOTER 6: Social Feed Grid Footer */}
                          {activeItemIndex === 5 && (
                            <footer className="w-full bg-slate-950 border border-slate-850 py-5 px-4 rounded-xl flex justify-between items-center text-[9px] shadow">
                              <div className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                                <span className="text-slate-400">All systems online</span>
                              </div>
                              <div className="flex gap-3 text-slate-400">
                                <span>Discord</span>
                                <span>YouTube</span>
                              </div>
                            </footer>
                          )}

                          {/* FOOTER 7: Location Contact Footer */}
                          {activeItemIndex === 6 && (
                            <footer className="w-full bg-white border border-slate-200 py-6 px-5 rounded-xl shadow grid grid-cols-2 gap-4 text-left text-[9px]">
                              <div>
                                <h6 className="font-bold text-slate-850 mb-1">Headquarters</h6>
                                <p className="text-[8px]">123 Design Blvd, Suite 100</p>
                                <p className="text-[8px]">San Francisco, CA 94103</p>
                              </div>
                            </footer>
                          )}

                          {/* FOOTER 8: E-Commerce Checkout Footer */}
                          {activeItemIndex === 7 && (
                            <footer className="w-full bg-slate-905 border border-slate-800 py-5 px-4 rounded-xl flex justify-between items-center text-[9px] text-slate-400 shadow">
                              <span>Secured Checkout Protection</span>
                              <div className="flex gap-1">
                                <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800 text-[7px] text-white">VISA</span>
                                <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800 text-[7px] text-white">AMEX</span>
                              </div>
                            </footer>
                          )}

                          {/* FOOTER 9: Tech SaaS Glowing Footer */}
                          {activeItemIndex === 8 && (
                            <footer className="w-full bg-slate-950 border border-slate-850 py-6 px-5 rounded-xl text-center space-y-2 relative overflow-hidden shadow-2xl">
                              <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(168,85,247,0.05),transparent_70%)]" />
                              <span className="font-extrabold text-[10px] text-purple-400 block z-10 relative">Powering modern SaaS design</span>
                            </footer>
                          )}

                          {/* FOOTER 10: Corporate Partner Banner Footer */}
                          {activeItemIndex === 9 && (
                            <footer className="w-full bg-white border border-slate-200 py-6 px-4 rounded-xl space-y-4 shadow text-[9px]">
                              <div className="flex justify-around items-center opacity-30 border-b border-slate-100 pb-3">
                                <span className="font-extrabold">GOOGLE</span>
                                <span className="font-extrabold">NETFLIX</span>
                              </div>
                              <div className="flex justify-between items-center text-[8px] text-slate-400">
                                <span>&copy; 2026 Corporate</span>
                              </div>
                            </footer>
                          )}

                        </div>
                      )}

                    </div>
                  </div>
                ) : (
                  /* CODE CONTAINER WITH PREMIUM BLUR MASK */
                  <div className="relative font-mono text-xs rounded-2xl bg-slate-950 border border-slate-850 p-4 max-h-[350px] sm:max-h-[420px] overflow-y-auto text-left scrollbar-thin">
                    
                    <pre className="whitespace-pre overflow-x-auto text-[10px] sm:text-xs">
                      {/* Fully Visible Portion (First 15%) */}
                      <code className="text-cyan-400">{visibleCode}</code>
                      
                      {/* Gate Conditional Section */}
                      {(activeItem.tier === "free" || isPremium) ? (
                        <code className="text-slate-300">{`\n` + hiddenCode}</code>
                      ) : (
                        <div className="relative mt-1">
                          
                          {/* Blurred Code Shadow */}
                          <code className="text-slate-600 blur-[5px] select-none pointer-events-none block whitespace-pre">
                            {`\n` + hiddenCode}
                          </code>
                          
                          {/* Lock Overlay Shield */}
                          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent p-6 text-center select-none z-25">
                            <div className="mb-3 p-3 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 animate-bounce">
                              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                              </svg>
                            </div>
                            <h5 className="text-white font-extrabold text-sm tracking-tight mb-1">
                              {t.lockText}
                            </h5>
                            <p className="text-slate-450 text-[10px] max-w-xs mx-auto mb-4">
                              {t.lockSub}
                            </p>
                            <button
                              onClick={togglePremium}
                              className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-slate-950 font-bold rounded-xl text-[10px] uppercase tracking-wider active:scale-95 transition-all shadow-lg shadow-cyan-500/10"
                            >
                              {t.upgradeBtn}
                            </button>
                          </div>

                        </div>
                      )}
                    </pre>
                  </div>
                )}
              </div>
            </div>

            {/* Simulated Subscription Benefits */}
            <div className={`p-6 rounded-3xl border ${bgCardTheme}`}>
              <h3 className={`text-sm font-bold uppercase tracking-wider ${isLight ? "text-slate-700" : "text-slate-350"} mb-4 flex items-center gap-2`}>
                <span className="w-2 h-2 rounded-full bg-indigo-550 inline-block" />
                {t.benefitsHeader}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                <div className={`p-3.5 rounded-2xl border ${isLight ? "bg-slate-50 border-slate-200 text-slate-700" : "bg-slate-950/40 border-slate-850 text-slate-300"}`}>
                  <p className="text-[10.5px] leading-relaxed">{t.benefit1}</p>
                </div>
                <div className={`p-3.5 rounded-2xl border ${isLight ? "bg-slate-50 border-slate-200 text-slate-700" : "bg-slate-950/40 border-slate-850 text-slate-300"}`}>
                  <p className="text-[10.5px] leading-relaxed">{t.benefit2}</p>
                </div>
                <div className={`p-3.5 rounded-2xl border ${isLight ? "bg-slate-50 border-slate-200 text-slate-700" : "bg-slate-950/40 border-slate-850 text-slate-300"}`}>
                  <p className="text-[10.5px] leading-relaxed">{t.benefit3}</p>
                </div>
                <div className={`p-3.5 rounded-2xl border ${isLight ? "bg-slate-50 border-slate-200 text-slate-700" : "bg-slate-950/40 border-slate-850 text-slate-300"}`}>
                  <p className="text-[10.5px] leading-relaxed">{t.benefit4}</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
