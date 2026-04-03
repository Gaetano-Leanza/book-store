// Laden der Daten aus dem localStorage.
// Wenn der Schlüssel existiert, wird der zugehörige Wert (als String) zurückgegeben.
// Wenn der Schlüssel nicht existiert, gibt getItem den Wert null zurück.
// Die Daten im localStorage werden als JSON-String gespeichert. Mit JSON.parse wird dieser String in ein JavaScript-Objekt (hier: ein Array) umgewandelt.
// Wenn getItem null zurückgibt (weil "books" nicht existiert), wird JSON.parse(null) einen Fehler auslösen, da null kein gültiger JSON-String ist.
// Fallback mit dem Logical OR (||) - Wenn der linke Teil null oder undefined ist, wird stattdessen das Array in diesen Klammern [] als Standardwert genutzt.
let books = JSON.parse(localStorage.getItem("books")) || [
  {
    id: 1,
    name: "Detektiv Conan - Band 68",
    author: "Gōshō Aoyama",
    likes: 1250,
    liked: true,
    favorited: false,
    price: 7.0,
    publishedYear: 2010,
    genre: "Manga",
    image: "assets/books/detectiv.png",
    comments: [
      {
        name: "Manga-Fan",
        comment:
          "Ein faszinierendes Buch, das mich von der ersten Seite an gefesselt hat.",
        isUserComment: false,
      },
      {
        name: "Bücherwurm",
        comment:
          "Die Handlung war fesselnd und die Charaktere unglaublich lebendig dargestellt.",
        isUserComment: false,
      },
    ],
  },
  {
    id: 2,
    name: "Wir Kinder vom Bahnhof Zoo",
    author: "Horst Rieck, Kai Hermann",
    likes: 1520,
    liked: true,
    favorited: false,
    price: 9.99,
    publishedYear: 2017,
    genre: "Jugendbücher",
    image: "assets/books/kids.png",
    comments: [
      {
        name: "Lese-Peter",
        comment:
          "Die Handlung war erschreckend und hat zum Nachdenken angeregt.",
        isUserComment: false,
      },
      {
        name: "Buchliebhaber",
        comment: "Ein Meisterwerk, das mich tief berührt und bewegt hat.",
        isUserComment: false,
      },
    ],
  },
  {
    id: 3,
    name: "Nato-Geheimarmeen in Europa",
    author: "Daniele Ganser",
    likes: 750,
    liked: false,
    favorited: false,
    price: 24.95,
    publishedYear: 2022,
    genre: "Sachbücher",
    image: "assets/books/nato.png",
    comments: [
      {
        name: "Buchkenner",
        comment:
          "Ein spannendes Sachbuch, das mich von Anfang an mitgerissen hat.",
        isUserComment: false,
      },
      {
        name: "Lesewurm",
        comment:
          "Ein packendes Sachbuch, das mich zum Nachdenken gebracht hat.",
        isUserComment: false,
      },
    ],
  },
  {
    id: 4,
    name: "Der letzte WäPython für Einsteiger",
    author: "Florian Dalwigk",
    likes: 1300,
    liked: true,
    favorited: false,
    price: 19.99,
    publishedYear: 2022,
    genre: "Sachbücher",
    image: "assets/books/python.png",
    comments: [],
  },
  {
    id: 5,
    name: "Ubuntu 24.04 LTS Schnelleinstieg",
    author: "Robert Gödl",
    likes: 890,
    liked: false,
    favorited: false,
    price: 22.0,
    publishedYear: 2024,
    genre: "Sachbücher",
    image: "assets/books/ubuntu.png",
    comments: [
      {
        name: "Computer-Nerd",
        comment: "Eins meiner Lieblingsbücher, absolut fesselnd.",
        isUserComment: false,
      },
      {
        name: "Leseratte",
        comment: "Sehr Einsteigerfreundlich geschrieben",
        isUserComment: false,
      },
    ],
  },
  {
    id: 6,
    name: "The Complete Sherlock Holmes Collection",
    author: "Arthur Conan Doyle",
    likes: 1450,
    liked: true,
    favorited: false,
    price: 20.0,
    publishedYear: 2025,
    genre: "Krimis & Thriller",
    image: "assets/books/sherlock.png",
    comments: [
      {
        name: "Krimi-Fan",
        comment:
          "Ein fesselndes Abenteuer, das mich von Anfang bis Ende mitgerissen hat.",
        isUserComment: false,
      },
    ],
  },
  {
    id: 7,
    name: "Botanicals – Naturmotive in Aquarell",
    author: "Sophie Crossart",
    likes: 920,
    liked: false,
    favorited: false,
    price: 22.0,
    publishedYear: 2024,
    genre: "Kunst & Kultur",
    image: "assets/books/aquarell.png",
    comments: [
      {
        name: "Künstlerin",
        comment: "Eine gute Anleitung in der Kunst der Aquarellmalerei.",
        isUserComment: false,
      },
    ],
  },
  {
    id: 8,
    name: "The Kamogawa Food Detectives",
    author: "Hisashi Kashiwai",
    likes: 1800,
    liked: true,
    favorited: false,
    price: 13.0,
    publishedYear: 2016,
    genre: "Fantasy",
    image: "assets/books/food.png",
    comments: [
      {
        name: "SciFi-Fan",
        comment:
          "Die Fantasiewelt war so lebendig, ich konnte das Buch kaum aus der Hand legen.",
        isUserComment: false,
      },
      {
        name: "Waldemar",
        comment: "Eine unglaublich berührende Geschichte.",
        isUserComment: false,
      },
      {
        name: "SciFi-Max",
        comment:
          "Spannende und interessante Charaktere machten diesen Roman einzigartig.",
        isUserComment: false,
      },
    ],
  },
  {
    id: 9,
    name: "Der Glukose-Trick",
    author: "Jessie Inchauspé",
    likes: 1800,
    liked: true,
    favorited: false,
    price: 13.0,
    publishedYear: 2022,
    genre: "Fit & Gesund",
    image: "assets/books/glukose.png",
    comments: [
      {
        name: "Muskelkater",
        comment: "Der Glukose-Trick ist einfach ein Gamechanger.",
        isUserComment: false,
      },
      {
        name: "Nett aber fett",
        comment: "Das wird mir endlich beim Abnehmen helfen.",
        isUserComment: false,
      },
    ],
  },
];

books = books.map((book) => ({
  ...book,
  favorited: book.hasOwnProperty("favorited") ? book.favorited : false,
}));

// EventListener

document.addEventListener("DOMContentLoaded", () => {
  if (!localStorage.getItem("books")) {
    saveBooks();
  } else {
    let storedBooks = JSON.parse(localStorage.getItem("books"));
    storedBooks.forEach((book) => {
      book.comments.forEach((comment) => {
        // Fehlende Eigenschaft 'isUserComment' hinzufügenf
        if (comment.isUserComment === undefined) {
          comment.isUserComment = false;
        }
      });
    });
    // Migrierte Daten zurück in den localStorage schreiben
    localStorage.setItem("books", JSON.stringify(storedBooks));
    // Globale 'books'-Variable aktualisieren
    books = storedBooks;
  }
  // Anzeige aktualisieren
  renderBooks();
});

document
  .getElementById("contactForm")
  ?.addEventListener("submit", function (e) {
    e.preventDefault();

    // Validierung
    const email = this.email.value;
    const message = this.message.value;

    if (!validateEmail(email)) {
      alert("Bitte gültige E-Mail-Adresse eingeben");
      return;
    }

    if (message.length < 10) {
      alert("Nachricht muss mindestens 10 Zeichen lang sein");
      return;
    }

    // Simulation des Sendevorgangs
    const button = this.querySelector('button[type="submit"]');
    button.disabled = true;
    button.innerHTML = 'Senden... <div class="spinner"></div>';

    setTimeout(() => {
      window.location.href = "../sites/send_mail.html";
    }, 1500);
  });

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
