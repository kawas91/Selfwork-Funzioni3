
let number = Number(prompt('Inserisci un numero da 0 a 9999'));

if (Number.isNaN(number) || number == undefined) {
    console.log('La scelta deve essere un numero');
} else if (number < 0 || number > 9999) {
    console.log('Il numero deve essere compreso tra 0 e 9999');
} else {
    contaCifre(Math.floor(number))
}


function contaCifre(numb) {

    numb = numb.toString()

    numb = numb.length

    console.log(`Il numero è composto da ${numb} cifre`);
}