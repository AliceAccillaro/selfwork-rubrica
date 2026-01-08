let nameInput = document.querySelector('#nameInput');
let numberInput = document.querySelector('#numberInput');

let btnShow = document.querySelector('#btnShow');
let btnAdd = document.querySelector('#btnAdd');
let btnRemove = document.querySelector('#btnRemove');
let btnEdit = document.querySelector('#btnEdit');

let containerContacts = document.querySelector('.containerContacts');

let check = false;

let rubrica = {
    listaContatti: [
        { name: 'Mario Rossi', number: '1234567890' },
        { name: 'Luigi Bianchi', number: '0987654321' },
        { name: 'Giulia Verdi', number: '1122334455' },
    ],

    showContacts() {
        containerContacts.innerHTML = '';
        this.listaContatti.forEach(contatto => {
            let p = document.createElement('p');
            p.innerHTML = `${contatto.name}: ${contatto.number}`;
            containerContacts.appendChild(p);
        });
    },

    addContacts(newName, newNumber) {
        this.listaContatti.push({ name: newName, number: newNumber });
    },

    editContacts(nome, numero) {
        this.listaContatti.forEach(contatto => {
            if (contatto.name === nome) {
                contatto.number = numero;
            }
        });
    },

    removeContacts(nome) {
        this.listaContatti = this.listaContatti.filter(
            contatto => contatto.name !== nome
        );
    }
};


btnShow.addEventListener('click', () => {
    if (!check) {
        rubrica.showContacts();
        btnShow.innerHTML = 'Nascondi Contatti';
        check = true;
    } else {
        containerContacts.innerHTML = '';
        btnShow.innerHTML = 'Mostra Contatti';
        check = false;
    }
});


btnAdd.addEventListener('click', () => {
    if (nameInput.value !== '') {
        rubrica.addContacts(nameInput.value, numberInput.value);
        nameInput.value = '';
        numberInput.value = '';
    }
});


btnRemove.addEventListener('click', () => {
    if (nameInput.value !== '') {
        rubrica.removeContacts(nameInput.value);
        nameInput.value = '';
    }
});


btnEdit.addEventListener('click', () => {
    if (nameInput.value !== '') {
        rubrica.editContacts(nameInput.value, numberInput.value);
        nameInput.value = '';
        numberInput.value = '';
    }
});
