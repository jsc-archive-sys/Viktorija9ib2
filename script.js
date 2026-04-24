// Šis kods ir kopēts un pielāgots no W3Schools pamācības par "Toggle Class"
// Avots: https://www.w3schools.com/howto/howto_js_toggle_class.asp
// Koda skaidrojums: Šī funkcija atrod lapas galveno "body" elementu un 
// pievieno vai noņem (toggle) CSS klasi "tumšais-rezims", kad lietotājs uzspiež pogu.

function mainitDizainu() {
    var elements = document.body;
    elements.classList.toggle("tumšais-rezims");
}