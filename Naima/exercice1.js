/*var nom = document.getElementById('nom');
var prenom = document.getElementById('prenom');
var email = document.getElementById('email');
var password = document.getElementById('password');
var date = document.getElementById('date');
var ville = document.getElementById('ville');
var conditions = document.getElementById('conditions');

var errNom = document.getElementById('err-nom');
var errPrenom = document.getElementById('err-prenom');
var errEmail = document.getElementById('err-email');
var errPassword = document.getElementById('err-password');
var errDate = document.getElementById('err-date');
var errVille = document.getElementById('err-ville');
var errGenre = document.getElementById('err-genre');
var errConditions = document.getElementById('err-conditions');

var resultat = document.getElementById('resultat');
var form = document.getElementById('formInscription');

nom.addEventListener('keyup', () => validerInput(nom, errNom, "Nom obligatoire"));
prenom.addEventListener('keyup', () => validerInput(prenom, errPrenom, "Prenom obligatoire"));
email.addEventListener('keyup', () => validerInput(email, errEmail, "Email obligatoire"));
password.addEventListener('keyup', () => validerInput(password, errPassword, "Mot de passe obligatoire"));
date.addEventListener('change', () => validerInput(date, errDate, "Date obligatoire"));
ville.addEventListener('change', () => validerInput(ville, errVille, "Ville obligatoire"));

conditions.addEventListener('change', () => {
    if(!conditions.checked){
        errConditions.textContent = "Accepter les conditions";
        errConditions.style.color = "red";
    } else {
        errConditions.textContent = "";
    }
});

function validerInput(input, err, message){
    if(input.value.trim() === ""){
        err.textContent = message;
        err.style.color = "red";
    } else {
        err.textContent = "";
    }
}

form.addEventListener("submit", function(e){
    e.preventDefault();
    var genre = "";
    var genres = document.getElementsByName('genre');
    for(var i=0; i<genres.length; i++){
        if(genres[i].checked){
            genre = genres[i].value;
        }
    }
    if(genre === ""){
        errGenre.textContent = "Choisissez un genre";
        errGenre.style.color = "red";
    } else {
        errGenre.textContent = "";
    }

    if(nom.value && prenom.value && email.value && password.value && date.value && ville.value && genre && conditions.checked){
        resultat.innerHTML =
            "Nom : " + nom.value + "<br>" +
            "Prenom : " + prenom.value + "<br>" +
            "Email : " + email.value + "<br>" +
            "Password : " + password.value + "<br>" +
            "Date : " + date.value + "<br>" +
            "Genre : " + genre + "<br>" +
            "Ville : " + ville.value;
    } else {
        resultat.innerHTML = "";
    }
});


var btnReset = document.querySelector("button[type='reset']");
btnReset.addEventListener("click", function(){
    resultat.innerHTML = "";
});*/
var nom = document.getElementById('nom');
var prenom = document.getElementById('prenom');
var email = document.getElementById('email');
var password = document.getElementById('password');
var date = document.getElementById('date');
var ville = document.getElementById('ville');
var conditions = document.getElementById('conditions');

var errNom = document.getElementById('err-nom');
var errPrenom = document.getElementById('err-prenom');
var errEmail = document.getElementById('err-email');
var errPassword = document.getElementById('err-password');
var errDate = document.getElementById('err-date');
var errVille = document.getElementById('err-ville');
var errGenre = document.getElementById('err-genre');
var errConditions = document.getElementById('err-conditions');

var resultat = document.getElementById('resultat');
var form = document.getElementById('formInscription');

nom.addEventListener('keyup', () => validerInput(nom, errNom, "Nom obligatoire"));
prenom.addEventListener('keyup', () => validerInput(prenom, errPrenom, "Prenom obligatoire"));
email.addEventListener('keyup', () => validerInput(email, errEmail, "Email obligatoire"));
password.addEventListener('keyup', () => validerInput(password, errPassword, "Mot de passe obligatoire"));
date.addEventListener('change', () => validerInput(date, errDate, "Date obligatoire"));
ville.addEventListener('change', () => validerInput(ville, errVille, "Ville obligatoire"));

conditions.addEventListener('change', () => {
    if(!conditions.checked){
        errConditions.textContent = "Accepter les conditions";
        errConditions.style.color = "red";
        conditions.style.outline = "2px solid red";
    } else {
        errConditions.textContent = "";
        conditions.style.outline = "";
    }
});

function validerInput(input, err, message){
    if(input.value.trim() === ""){
        err.textContent = message;
        err.style.color = "red";
        input.style.border = "2px solid red";
    } else {
        err.textContent = "";
        input.style.border = "";
    }
}

form.addEventListener("submit", function(e){
    e.preventDefault();
    var genre = "";
    var genres = document.getElementsByName('genre');

    for(var i=0; i<genres.length; i++){
        if(genres[i].checked){
            genre = genres[i].value;
        }
    }

    if(genre === ""){
        errGenre.textContent = "Choisissez un genre";
        errGenre.style.color = "red";
    } else {
        errGenre.textContent = "";
    }

    if(nom.value && prenom.value && email.value && password.value && date.value && ville.value && genre && conditions.checked){
        resultat.innerHTML =
            "Nom : " + nom.value + "<br>" +
            "Prenom : " + prenom.value + "<br>" +
            "Email : " + email.value + "<br>" +
            "Password : " + password.value + "<br>" +
            "Date : " + date.value + "<br>" +
            "Genre : " + genre + "<br>" +
            "Ville : " + ville.value;
    } else {
        resultat.innerHTML = "";
    }
});

var btnReset = document.querySelector("button[type='reset']");
btnReset.addEventListener("click", function(){
    resultat.innerHTML = "";
});