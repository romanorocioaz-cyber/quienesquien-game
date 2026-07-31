import accordionImage from "../assets/components/accordion.svg";
import bottomSheetImage from "../assets/components/bottom-sheet.svg";
import cardImage from "../assets/components/card.svg";
import carouselImage from "../assets/components/carousel.svg";
import chipImage from "../assets/components/chip.svg";
import drawerImage from "../assets/components/drawer.svg";
import floatingActionButtonImage from "../assets/components/floating-action-button.svg";
import modalImage from "../assets/components/modal.svg";
import snackbarImage from "../assets/components/snackbar.svg";
import tooltipImage from "../assets/components/tooltip.svg";
import type { Question } from "../types/question";

export const questions = [
  {
    id: "bottom-sheet",
    componentName: "Bottom Sheet",
    image: bottomSheetImage,
    imageAlt:
      "Panel con bordes redondeados que emerge desde la parte inferior de una pantalla móvil",
    options: ["Bottom Sheet", "Modal", "Snackbar"],
    correctAnswer: "Bottom Sheet",
    explanation:
      "Un bottom sheet es un panel que aparece desde el borde inferior y se superpone parcialmente al contenido principal.",
    functionality:
      "Sirve para presentar acciones o información contextual sin sacar a la persona de la pantalla actual. Se utiliza especialmente en interfaces móviles cuando las opciones están relacionadas con el contenido visible.",
    usageExample:
      "Al tocar Compartir en una aplicación móvil, un panel inferior muestra las aplicaciones disponibles.",
    category: "Superposición",
    difficulty: "beginner",
  },
  {
    id: "modal",
    componentName: "Modal",
    image: modalImage,
    imageAlt:
      "Ventana centrada sobre una interfaz oscurecida, con un título, contenido y dos acciones",
    options: ["Drawer", "Modal", "Tooltip"],
    correctAnswer: "Modal",
    explanation:
      "Un modal es una ventana que aparece sobre el contenido principal y concentra la atención en una tarea o información.",
    functionality:
      "Sirve para solicitar una decisión o completar una acción breve sin abandonar la pantalla actual. Se utiliza cuando la interacción requiere atención antes de continuar.",
    usageExample:
      "Antes de eliminar un archivo, un modal solicita confirmar o cancelar la acción.",
    category: "Superposición",
    difficulty: "beginner",
  },
  {
    id: "tooltip",
    componentName: "Tooltip",
    image: tooltipImage,
    imageAlt:
      "Pequeña etiqueta de ayuda situada junto a un botón con icono dentro de una barra",
    options: ["Tooltip", "Chip", "Snackbar"],
    correctAnswer: "Tooltip",
    explanation:
      "Un tooltip es un mensaje breve que describe o aclara la función de un elemento de la interfaz.",
    functionality:
      "Sirve para aportar contexto sin ocupar espacio permanente. Se utiliza al enfocar o señalar controles cuyo significado podría no ser evidente.",
    usageExample:
      "Al colocar el puntero sobre un icono de papelera aparece el texto Eliminar.",
    category: "Ayuda contextual",
    difficulty: "beginner",
  },
  {
    id: "snackbar",
    componentName: "Snackbar",
    image: snackbarImage,
    imageAlt:
      "Mensaje horizontal temporal situado cerca del borde inferior de una aplicación",
    options: ["Snackbar", "Bottom Sheet", "Card"],
    correctAnswer: "Snackbar",
    explanation:
      "Un snackbar es un aviso breve y temporal que informa el resultado de una acción.",
    functionality:
      "Sirve para confirmar cambios o comunicar estados sin interrumpir el flujo. Se utiliza cuando el mensaje no necesita una respuesta inmediata.",
    usageExample:
      "Después de guardar un documento aparece el mensaje Cambios guardados con una acción opcional para deshacer.",
    category: "Feedback",
    difficulty: "beginner",
  },
  {
    id: "accordion",
    componentName: "Accordion",
    image: accordionImage,
    imageAlt:
      "Lista vertical de secciones, una de ellas expandida para mostrar contenido adicional",
    options: ["Accordion", "Drawer", "Carousel"],
    correctAnswer: "Accordion",
    explanation:
      "Un accordion organiza contenido en secciones que pueden expandirse y contraerse.",
    functionality:
      "Sirve para reducir la cantidad de información visible a la vez. Se utiliza cuando varias secciones relacionadas deben compartir un espacio limitado.",
    usageExample:
      "Una página de preguntas frecuentes permite abrir cada pregunta para leer su respuesta.",
    category: "Organización de contenido",
    difficulty: "beginner",
  },
  {
    id: "card",
    componentName: "Card",
    image: cardImage,
    imageAlt:
      "Bloque rectangular elevado que agrupa una imagen, un título, texto y una acción",
    options: ["Card", "Chip", "Modal"],
    correctAnswer: "Card",
    explanation:
      "Una card es un contenedor visual que agrupa información y acciones relacionadas como una unidad.",
    functionality:
      "Sirve para facilitar el escaneo y la comparación de contenido. Se utiliza en listados, catálogos, noticias o paneles donde cada elemento necesita una estructura propia.",
    usageExample:
      "Una tienda muestra cada producto en una tarjeta con foto, nombre, precio y botón de compra.",
    category: "Contenido",
    difficulty: "beginner",
  },
  {
    id: "chip",
    componentName: "Chip",
    image: chipImage,
    imageAlt:
      "Conjunto de etiquetas compactas con forma de píldora, una de ellas seleccionada",
    options: ["Chip", "Tooltip", "Floating Action Button"],
    correctAnswer: "Chip",
    explanation:
      "Un chip es un elemento compacto que representa una etiqueta, atributo, filtro o selección.",
    functionality:
      "Sirve para mostrar información breve o permitir elecciones rápidas. Se utiliza cuando varias opciones cortas deben ocupar poco espacio.",
    usageExample:
      "En un buscador de recetas, los chips Vegetariano y Sin gluten permiten activar filtros.",
    category: "Selección",
    difficulty: "beginner",
  },
  {
    id: "drawer",
    componentName: "Drawer",
    image: drawerImage,
    imageAlt:
      "Panel de navegación abierto desde el lateral izquierdo sobre parte del contenido",
    options: ["Drawer", "Bottom Sheet", "Accordion"],
    correctAnswer: "Drawer",
    explanation:
      "Un drawer es un panel lateral que entra desde uno de los bordes de la pantalla.",
    functionality:
      "Sirve para alojar navegación, filtros o herramientas secundarias. Se utiliza cuando esos controles deben estar disponibles sin permanecer siempre visibles.",
    usageExample:
      "Al tocar el botón de menú en una aplicación móvil, se abre un panel lateral con las secciones principales.",
    category: "Navegación",
    difficulty: "beginner",
  },
  {
    id: "carousel",
    componentName: "Carousel",
    image: carouselImage,
    imageAlt:
      "Serie horizontal de contenidos, con una tarjeta principal, elementos laterales parciales y controles de avance",
    options: ["Carousel", "Card", "Drawer"],
    correctAnswer: "Carousel",
    explanation:
      "Un carousel muestra una secuencia de contenidos dentro de un mismo espacio, desplazándolos horizontalmente.",
    functionality:
      "Sirve para recorrer varios elementos relacionados sin mostrarlos todos a la vez. Se utiliza para galerías, productos destacados o introducciones breves.",
    usageExample:
      "La ficha de un producto permite avanzar entre distintas fotografías mediante flechas.",
    category: "Contenido",
    difficulty: "beginner",
  },
  {
    id: "floating-action-button",
    componentName: "Floating Action Button",
    image: floatingActionButtonImage,
    imageAlt:
      "Botón circular destacado con un símbolo de suma, flotando sobre la esquina inferior de una pantalla",
    options: ["Floating Action Button", "Chip", "Snackbar"],
    correctAnswer: "Floating Action Button",
    explanation:
      "Un floating action button es un botón circular prominente que flota sobre el contenido.",
    functionality:
      "Sirve para destacar la acción principal de una pantalla. Se utiliza cuando existe una acción frecuente y claramente prioritaria.",
    usageExample:
      "En una aplicación de notas, un botón flotante con el símbolo más crea una nota nueva.",
    category: "Acción",
    difficulty: "beginner",
  },
] as const satisfies readonly Question[];

