// Diese Funktion aktualisiert den Likezähler und Likebutton (Farbe des Herzes)
function toggleLike(index) {
  // Buch aus dem Array holen
  const book = books[index];
  // Like-Status umschalten
  book.liked = !book.liked;
  // Likes-Zähler aktualisieren (bei Like: +1 / bei Unlike: -1)
  book.likes += book.liked ? 1 : -1;
  // Speichern und Anzeige aktualisieren
  saveBooks();
  renderBooks();
}

function toggleFavorite(index) {
  const book = books[index];
  book.favorited = !book.favorited;

  // Update Hauptspeicher
  localStorage.setItem("books", JSON.stringify(books));

  // Update Favoriten-Liste
  const favorites = JSON.parse(localStorage.getItem("bookFavorites")) || [];
  const existingIndex = favorites.findIndex((f) => f.id === book.id);

  if (book.favorited) {
    if (existingIndex === -1) {
      // Klonen des Objekts mit korrigierten Pfaden
      const favoriteBook = {
        ...book,
        image: `../${book.image}`, // Pfad für Favoritenseite anpassen
      };
      favorites.push(favoriteBook);
    }
  } else {
    if (existingIndex !== -1) {
      favorites.splice(existingIndex, 1);
    }
  }

  localStorage.setItem("bookFavorites", JSON.stringify(favorites));
  renderBooks();
}

// Diese Funktion zeigt Bücher in der Webseite an
function renderBooks() {
  // Hier wird das HTML-Element mit der ID "bookContainer" ausgewählt, das als Container für die Buchdarstellungen dient
  let container = document.getElementById("bookContainer");
  // Datenverarbeitung
  // innerHTML ersetzt den gesamten Inhalt des Containers mit dem generierten HTML
  // books ist mein Array mit den Buchobjekten
  container.innerHTML = books
    // .map() wandelt jedes Buch im Array mit der Funktion generateBookHTML in HTML-Code um
    .map((book, index) => generateBookHTML(book, index))
    // join("") kombiniert alle entstandenen HTML-Strings zu einem großen String
    .join("");
}

// Speichert das books-Array im localStorage des Browsers
// JSON.stringify() konvertiert das JavaScript-Array in einen JSON-String
// Der Eintrag wird unter dem Schlüssel "books" gespeichert
function saveBooks() {
  localStorage.setItem("books", JSON.stringify(books));
  const favorites = books
    .filter((book) => book.favorited)
    .map((book) => ({ ...book })); // Clone der Objekte
  localStorage.setItem("bookFavorites", JSON.stringify(favorites));
}

// Diese Funktion fügt einen neuen Kommentar hinzu
function addComment(index) {
  // Holt die HTML-Elemente für Name und Kommentar-Text
  let nameInput = document.getElementById(`commentName${index}`);
  let textInput = document.getElementById(`commentText${index}`);
  // Eingabewerte trimmen (Leerzeichen entfernen)
  let name = nameInput.value.trim();
  let comment = textInput.value.trim();
  // Überprüft, ob beide Felder ausgefüllt sind
  if (name && comment) {
    // Neuen Kommentar zum Buch-Array hinzufügen
    books[index].comments.push({
      // Autorenname
      name: name,
      // Kommentar
      comment: comment,
      // Kennzeichen dafür, dass es mein selbsteingegebner Kommentar ist (so dass ich Zugriff darauf habe im Gegensatz zu den anderen Kommentaren)
      isUserComment: true,
    });
    // Eingabefelder zurücksetzen
    nameInput.value = "";
    textInput.value = "";
    // Speichern und Anzeige aktualisieren
    saveBooks();
    renderBooks();
  }
}

// Diese Funktion löscht meinen Kommentar aus dem Kommentarfeld
function deleteComment(bookIndex, commentIndex) {
  // Zeigt einen Popup-Dialog mit "OK" und "Abbrechen" an
  // Wenn der ich auf OK klicke, wird der Code innerhalb des if-Blocks ausgeführt
  if (confirm("Möchten Sie diesen Kommentar wirklich löschen?")) {
    // books[bookIndex]: Greift auf das Buch im Array books an der Stelle bookIndex zu
    // .comments: Greift auf das Kommentar-Array des ausgewählten Buchs zu
    // .splice(commentIndex, 1): Entfernt 1 Element aus dem Kommentar-Array ab der Position commentIndex (löscht den Kommentar)
    books[bookIndex].comments.splice(commentIndex, 1);
    // Speichern und Anzeige aktualisieren
    saveBooks();
    renderBooks();
  }
}

// Diese Funktion startet den Bearbeitungsmodus
function startEdit(bookIndex, commentIndex) {
  // books[bookIndex]: Wählt das Buch aus dem books-Array anhand des Index aus
  // .comments[commentIndex]: Greift auf den spezifischen Kommentar im Buch zu
  // .isEditing = true: Setzt die Eigenschaft isEditing des Kommentars auf true. Dies aktiviert den Bearbeitungsmodus für den Kommentar
  books[bookIndex].comments[commentIndex].isEditing = true;
  renderBooks();
}

// Diese Funktion beendet den Bearbeitungsmodus
// bookIndex: Der Index des Buches im books-Array / commentIndex: Der Index des Kommentars im jeweiligen Buchobjekt
function cancelEdit(bookIndex, commentIndex) {
  // books[bookIndex]: Wählt das Buch aus dem books-Array anhand des Index aus
  // .comments[commentIndex]: Greift auf den spezifischen Kommentar im Buch zu
  // .isEditing = false: Setzt die Eigenschaft isEditing des Kommentars auf false. Dies deaktiviert den Bearbeitungsmodus für den Kommentar
  books[bookIndex].comments[commentIndex].isEditing = false;
  // Aktualisiert die Darstellung der Bücherliste im HTML
  renderBooks();
}

// Diese Funktion speichert den bearbeiteten Kommentar
function saveEditedComment(bookIndex, commentIndex) {
  // HTML-Element auswählen anhand der ID (bookIndex: Index des Buches im Array books. commentIndex: Index des Kommentars im Buch-Objekt.)
  let commentElement = document.getElementById(
    `comment${bookIndex}_${commentIndex}`
  );
  // Liest die Werte aus den Eingabefeldern (Klasse .edit-comment-name für den Namen, .edit-comment-text für den Text) und entfernt Leerzeichen am Anfang/Ende
  // querySelector-Befehl ist eine Methode zum Auswählen von HTML-Elementen im Document Object Model (DOM)
  let newName = commentElement.querySelector(".edit-comment-name").value.trim();
  let newText = commentElement.querySelector(".edit-comment-text").value.trim();

  // Prüft ob beide Felder gefüllt sind
  if (newName && newText) {
    // Aktualisiert den Kommentar mit: Spread-Operator (...) zur Übernahme bestehender Eigenschaften / Neuem Namen und Text / Zurücksetzen des Bearbeitungsmodus
    books[bookIndex].comments[commentIndex] = {
      ...books[bookIndex].comments[commentIndex],
      name: newName,
      comment: newText,
      isEditing: false,
    };
    // Speichern und Anzeige aktualisieren
    saveBooks();
    renderBooks();
  }
}

function loadFavorites() {
  const container = document.getElementById("favorites-container");

  // 1. Daten aus beiden Quellen holen
  const savedFavorites =
    JSON.parse(localStorage.getItem("bookFavorites")) || [];
  const allBooks = JSON.parse(localStorage.getItem("books")) || [];

  // 2. Bücher mit vollständigen Daten mergen
  const completeFavorites = savedFavorites.map((fav) => {
    const fullBookData = allBooks.find((b) => b.id === fav.id);
    return fullBookData
      ? { ...fullBookData, image: `../${fullBookData.image}` }
      : fav;
  });

  // 3. HTML generieren
  if (completeFavorites.length > 0) {
    container.innerHTML = completeFavorites
      .map(
        (book, index) => `
        <div class="book-card">
          ${generateImageHTML(book)}
          <h2>${book.name}</h2>
          <p>Von ${book.author}</p>
          <div class="book-details">
            <p>Genre: ${book.genre}</p>
            <p>Erscheinungsjahr: ${book.publishedYear}</p>
            <p>Preis: €${book.price.toFixed(2)}</p>
            <p>Likes: ${book.likes}</p>
          </div>
          <div class="buttons-container">
            <button class="favorite-btn favorited" 
                    onclick="toggleFavorite(${index})"
                    aria-label="Favorit entfernen">★</button>
          </div>
        </div>`
      )
      .join("");
  } else {
    container.innerHTML = "<p>Noch keine Favoriten gespeichert</p>";
  }
}
