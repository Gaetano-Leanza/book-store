const generateImageHTML = (book) =>
  book.image
    ? `<img src="./${book.image}" alt="${book.name}" class="book-image">`
    : "";

const generateDetailsHTML = (book) => `
  <div class="book-details">
    ${[
      "Genre: " + book.genre,
      "Erscheinungsjahr: " + book.publishedYear,
      `Preis: €${book.price.toFixed(2)}`,
      "Likes: " + book.likes,
    ]
      .map((detail) => `<p>${detail}</p>`)
      .join("")}
  </div>`;

const generateLikeButton = (book, index) =>
  `<button class="like-btn ${
    book.liked ? "liked" : ""
  }" onclick="toggleLike(${index})"></button>`;

const generateFavoriteButton = (book, index) =>
  `<button class="favorite-btn ${book.favorited ? "favorited" : ""}" 
           onclick="toggleFavorite(${index})"
           aria-label="Als Favorit markieren">★</button>`;

const generateCommentsHTML = (book, index) => `
  <div class="comments-section">
    <h3>Kommentare (${book.comments.length}):</h3>
    ${generateCommentForm(index)}
    ${
      book.comments.length
        ? book.comments.map((c, i) => generateCommentHTML(c, index, i)).join("")
        : "<p>Noch keine Kommentare</p>"
    }
  </div>`;

const generateCommentForm = (index) => `
  <div class="comment-form">
    <input type="text" id="commentName${index}" placeholder="Dein Name" required>
    <textarea id="commentText${index}" placeholder="Dein Kommentar..." required></textarea>
    <button onclick="addComment(${index})">Kommentar hinzufügen</button>
  </div>`;

const generateCommentHTML = (comment, index, commentIndex) => `
  <div class="comment" id="comment${index}_${commentIndex}">
    ${
      comment.isEditing
        ? generateEditInterface(comment, index, commentIndex)
        : `
      <div class="comment-content">
        <strong>${comment.name}:</strong>
        <p class="comment-text" class="left-text">${comment.comment}</p>
      </div>
      ${
        comment.isUserComment
          ? generateCommentControls(index, commentIndex)
          : ""
      }
    `
    }
  </div>`;

const generateEditInterface = (comment, index, commentIndex) => `
  <div class="edit-comment-container">
    <input type="text" value="${comment.name}" class="edit-comment-name">
    <textarea class="edit-comment-text">${comment.comment}</textarea>
    <div class="edit-buttons">
      <button class="save-edit" onclick="saveEditedComment(${index}, ${commentIndex})">Speichern</button>
      <button class="cancel-edit" onclick="cancelEdit(${index}, ${commentIndex})">Abbrechen</button>
    </div>
  </div>`;

const generateCommentControls = (index, commentIndex) => `
  <div class="comment-controls">
    <button class="comment-btn delete-btn" onclick="deleteComment(${index}, ${commentIndex})">Löschen</button>
    <button class="comment-btn edit-btn" onclick="startEdit(${index}, ${commentIndex})">Bearbeiten</button>
  </div>`;

function generateBookHTML(book, index) {
  return `
    <div class="book-card">
      ${generateImageHTML(book)}
      <h2>${book.name}</h2>
      <p>Von ${book.author}</p>
      ${generateDetailsHTML(book)}
      <div class="buttons-container">
        ${generateLikeButton(book, index)}
        ${generateFavoriteButton(book, index)}
      </div>
      ${generateCommentsHTML(book, index)}
    </div>`;
}
