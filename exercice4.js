
const notes = [12, 8, 15, 6, 18, 10, 14];

const calculerMoyenne = function(notes) {
    let somme = 0;

    for (let i = 0; i < notes.length; i++) {
        somme += notes[i];
    }

    return somme / notes.length;
};

const estAdmis = (note) => note >= 10;

const notesAdmis = notes.filter(estAdmis);

const nouvellesNotes = notes.map(note =>
    Math.min(note + 1, 20)
);

console.log("Moyenne :", calculerMoyenne(notes));
console.log("Admis :", notesAdmis);
console.log("Nouvelles notes :", nouvellesNotes);

notes.forEach(note => console.log(note));
