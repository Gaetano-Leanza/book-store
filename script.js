// Globale Variablen
let notesTitles = [];
let notes = [];
let archiveNotesTitles = []; 
let archiveNotes = [];       
let trashNotesTitles = [];
let trashNotes = [];

// LocalStorage-Funktionen
function saveToLocalStorage() {
    const state = {
        notes: { titles: notesTitles, content: notes },
        archive: { titles: archiveNotesTitles, content: archiveNotes },
        trash: { titles: trashNotesTitles, content: trashNotes }
    };
    localStorage.setItem('notesAppState', JSON.stringify(state));
}

function loadFromLocalStorage() {
    const savedState = localStorage.getItem('notesAppState');
    if (savedState) {
        const state = JSON.parse(savedState);
        notesTitles = state.notes?.titles || [];
        notes = state.notes?.content || [];
        archiveNotesTitles = state.archive?.titles || [];
        archiveNotes = state.archive?.content || [];
        trashNotesTitles = state.trash?.titles || [];
        trashNotes = state.trash?.content || [];
    }
}

// Fügt eine neue Notiz hinzu
function addNote() {

    // Beide Eingabefelder auslesen
    let titleInput = document.getElementById('title_input_field');  
    let noteInput = document.getElementById('note_input_field');    
    
    // Werte trimmen und prüfen
    let title = titleInput.value.trim();    
    let note = noteInput.value.trim();     

    // Validierung
    if (!title || !note) {       
        showAlert();             
        return;                  
    }

    // Notiz hinzufügen
    notesTitles.push(title);    
    notes.push(note);             
    
    // Felder leeren und Anzeige aktualisieren
    titleInput.value = '';     
    noteInput.value = '';        
    renderNotes();   
    saveToLocalStorage();     
}

// Alert-Funktionen (wenn mindestens eins der beiden Input-Felder nicht ausgefüllt wurde)
  // Diese Funktion macht den customAlert sichtbar.
  function showAlert() {                                                  
    document.getElementById("customAlert").classList.remove("hidden");  
    // Overlay hinzufügen
    const overlay = document.createElement("div");    
    overlay.classList.add("alert-overlay");         
    document.body.appendChild(overlay);           
  }
  
  // Diese Funktion schließt den customAlert.
  function closeAlert() {
    document.getElementById("customAlert").classList.add("hidden"); 
    // Overlay entfernen
    document.querySelector(".alert-overlay")?.remove();           
  }                                                                

function renderNotes() {
    let contentRef = document.getElementById('notesContent'); 
    contentRef.innerHTML = ''; 

    notes.forEach((note, index) => {  
        contentRef.innerHTML += `
            <div class="note-item">                                 
                <p> <strong>${notesTitles[index]}:</strong>          
                 ${note}</p>        
                <div class="note-buttons">   
                    <button onclick="moveToTrash(${index})">Papierkorb</button>  
                    <button onclick="moveToArchive(${index})">Archiv</button>   
                </div>
          </div>
        `;
    });
}

function renderArchive() {
    let archiveContentRef = document.getElementById('archiveContent');
    archiveContentRef.innerHTML = '';
    
    archiveNotes.forEach((note, index) => {
        archiveContentRef.innerHTML += `
            <div class="archive-item">
                <p> <strong>${archiveNotesTitles[index]}:</strong> 
                ${note}</p>
                <div class="archive-buttons">
                    <button onclick="moveToTrashFromArchive(${index})">Papierkorb</button>        
                    <button onclick="moveToNotesFromArchive(${index})">Notizen</button>   
                </div>
                </div>  
            </div>
        `;
    });
}

// Aktualisiert die Anzeige der gelöschten Notizen im Papierkorb.
function renderTrashNotes() {
    let trashContentRef = document.getElementById('trashContent');  
    trashContentRef.innerHTML = '';                               
    
    trashNotes.forEach((note, index) => {                         
        trashContentRef.innerHTML += `                               
            <div class="trash-item">
                <p> <strong>${trashNotesTitles[index]}:</strong>                       
                ${note}</p>                                                            
                <div class="trash-buttons">
                   <button onclick="deletePermanently(${index})">löschen</button>      
                   <button onclick="restoreFromTrash(${index})">Notzien</button>    
                </div>  
            </div>
        `;
    });
}

// Diese Funktion verschiebt die Notiz in das Archiv
function moveToArchive(index) {
    archiveNotes.push(notes.splice(index, 1)[0]);
    archiveNotesTitles.push(notesTitles.splice(index, 1)[0]);
    
    renderNotes();
    renderArchive(); 
    saveToLocalStorage();
}

// Diese Funktion verschiebt Notizen aus dem Archiv in den Papierkorb
function moveToTrashFromArchive(index) {
    trashNotes.push(archiveNotes.splice(index, 1)[0]);
    trashNotesTitles.push(archiveNotesTitles.splice(index, 1)[0]);
    renderArchive();
    renderTrashNotes();
    saveToLocalStorage();
}

// Diese Funktion verschiebt die Notiz zurück aus dem Archiv
function moveToNotesFromArchive(index) {
    // Notiz aus dem Archiv holen
    let restoredNote = archiveNotes.splice(index, 1)[0];
    let restoredTitle = archiveNotesTitles.splice(index, 1)[0];
    
    // Zurück in die normalen Notizen verschieben
    notes.push(restoredNote);
    notesTitles.push(restoredTitle);
    
    // Anzeige aktualisieren
    renderNotes();
    renderArchive();
    saveToLocalStorage();
}

// Diese Funktion verschiebt die Notiz in den Papierkorb
function moveToTrash(index) {
    trashNotes.push(notes.splice(index, 1)[0]);                
    trashNotesTitles.push(notesTitles.splice(index, 1)[0]);    
    renderNotes();                                             
    renderTrashNotes();      
    saveToLocalStorage();                             
}

//  Diese Funktion löscht die Notiz endgültig aus dem Papierkorb
function deletePermanently(index) {         
    trashNotes.splice(index, 1);            
    trashNotesTitles.splice(index, 1);      
    renderTrashNotes();    
    saveToLocalStorage();            
}

// Diese Funktion stellt die Notizen wider her
function restoreFromTrash(index) {
    // Notiz aus dem Papierkorb holen
    const restoredNote = trashNotes.splice(index, 1)[0];
    const restoredTitle = trashNotesTitles.splice(index, 1)[0];
    
    // Zurück in die ursprünglichen Arrays verschieben
    notes.push(restoredNote);
    notesTitles.push(restoredTitle);
    
    // Anzeige aktualisieren
    renderNotes();
    renderTrashNotes();
    saveToLocalStorage();
}