// ========================================
// GLOBALNE VARIJABLE I INICIJALIZACIJA
// ========================================

// Dohvatanje HTML elemenata pomoću ID-a
const loginTab = document.getElementById('loginTab');
const signupTab = document.getElementById('signupTab');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

// Dugmići
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const showUsersBtn = document.getElementById('showUsersBtn');
const clearUsersBtn = document.getElementById('clearUsersBtn');

// Input polja za LOGIN
const loginUsername = document.getElementById('loginUsername');
const loginPassword = document.getElementById('loginPassword');

// Input polja za SIGNUP
const signupUsername = document.getElementById('signupUsername');
const signupEmail = document.getElementById('signupEmail');
const signupPassword = document.getElementById('signupPassword');
const signupPasswordConfirm = document.getElementById('signupPasswordConfirm');

// Poruke
const loginMessage = document.getElementById('loginMessage');
const signupMessage = document.getElementById('signupMessage');
const usersList = document.getElementById('usersList');

// ========================================
// FUNKCIJE ZA RAD SA localStorage
// ========================================

/**
 * Funkcija za dohvatanje svih korisnika iz localStorage
 * localStorage je "kutija" u browseru gdje možemo čuvati podatke
 * Podaci ostaju čak i kad zatvorimo browser!
 */
function getUsers() {
    // Pokušaj dohvatiti korisnike iz localStorage
    const users = localStorage.getItem('users');
    
    // Ako postoje, pretvori ih iz JSON stringa u JavaScript objekat
    // Ako ne postoje, vrati prazan niz
    return users ? JSON.parse(users) : [];
}

/**
 * Funkcija za spremanje korisnika u localStorage
 * @param {Array} users - Niz korisnika koji će biti spremljeni
 */
function saveUsers(users) {
    // Pretvori JavaScript objekat u JSON string i spremi u localStorage
    localStorage.setItem('users', JSON.stringify(users));
}

/**
 * Funkcija za provjeru da li korisničko ime već postoji
 * @param {string} username - Korisničko ime koje provjeravamo
 * @returns {boolean} - true ako korisnik postoji, false ako ne postoji
 */
function userExists(username) {
    const users = getUsers();
    // Koristi metodu find() da pronađe korisnika sa istim imenom
    return users.find(user => user.username === username) !== undefined;
}

/**
 * Funkcija za validaciju prijave (login)
 * @param {string} username - Korisničko ime
 * @param {string} password - Lozinka
 * @returns {boolean} - true ako su podaci tačni, false ako nisu
 */
function validateLogin(username, password) {
    const users = getUsers();
    // Pronađi korisnika sa istim korisničkim imenom i lozinkom
    const user = users.find(u => u.username === username && u.password === password);
    return user !== undefined;
}

// ========================================
// FUNKCIJE ZA PRIKAZ PORUKA
// ========================================

/**
 * Funkcija za prikaz poruke korisniku
 * @param {HTMLElement} messageElement - Element u kojem prikazujemo poruku
 * @param {string} text - Tekst poruke
 * @param {string} type - Tip poruke ('success' ili 'error')
 */
function showMessage(messageElement, text, type) {
    messageElement.textContent = text;
    messageElement.className = `message show ${type}`;
    
    // Automatski sakrij poruku nakon 5 sekundi
    setTimeout(() => {
        messageElement.className = 'message';
    }, 5000);
}

// ========================================
// EVENT LISTENERS - Reagovanje na klikove
// ========================================

/**
 * Prebacivanje na Login tab
 * Event listener čeka da korisnik klikne na dugme
 */
loginTab.addEventListener('click', () => {
    // Dodaj 'active' klasu na Login tab
    loginTab.classList.add('active');
    signupTab.classList.remove('active');
    
    // Prikaži Login formu, sakrij Signup formu
    loginForm.classList.remove('hidden');
    signupForm.classList.add('hidden');
});

/**
 * Prebacivanje na Signup tab
 */
signupTab.addEventListener('click', () => {
    signupTab.classList.add('active');
    loginTab.classList.remove('active');
    
    signupForm.classList.remove('hidden');
    loginForm.classList.add('hidden');
});

/**
 * REGISTRACIJA - Kada korisnik klikne "Registruj se"
 */
signupBtn.addEventListener('click', () => {
    // Dohvati vrijednosti iz input polja
    const username = signupUsername.value.trim();
    const email = signupEmail.value.trim();
    const password = signupPassword.value;
    const passwordConfirm = signupPasswordConfirm.value;
    
    // VALIDACIJA 1: Provjeri da li su sva polja popunjena
    if (!username || !email || !password || !passwordConfirm) {
        showMessage(signupMessage, '❌ Molimo popunite sva polja!', 'error');
        return;
    }
    
    // VALIDACIJA 2: Provjeri dužinu korisničkog imena
    if (username.length < 4) {
        showMessage(signupMessage, '❌ Korisničko ime mora imati minimalno 4 karaktera!', 'error');
        return;
    }
    
    // VALIDACIJA 3: Provjeri da li je email validan
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showMessage(signupMessage, '❌ Unesite validnu email adresu!', 'error');
        return;
    }
    
    // VALIDACIJA 4: Provjeri dužinu lozinke
    if (password.length < 6) {
        showMessage(signupMessage, '❌ Lozinka mora imati minimalno 6 karaktera!', 'error');
        return;
    }
    
    // VALIDACIJA 5: Provjeri da li se lozinke podudaraju
    if (password !== passwordConfirm) {
        showMessage(signupMessage, '❌ Lozinke se ne podudaraju!', 'error');
        return;
    }
    
    // VALIDACIJA 6: Provjeri da li korisničko ime već postoji
    if (userExists(username)) {
        showMessage(signupMessage, '❌ Korisničko ime već postoji! Izaberite drugo.', 'error');
        return;
    }
    
    // SVE JE OK - Kreiraj novog korisnika
    const newUser = {
        username: username,
        email: email,
        password: password,
        createdAt: new Date().toLocaleString('sr-RS') // Datum i vrijeme registracije
    };
    
    // Dodaj novog korisnika u listu i spremi
    const users = getUsers();
    users.push(newUser);
    saveUsers(users);
    
    // Prikaži poruku o uspjehu
    showMessage(signupMessage, '✅ Uspješno ste se registrovali! Sada se možete prijaviti.', 'success');
    
    // Očisti formu
    signupUsername.value = '';
    signupEmail.value = '';
    signupPassword.value = '';
    signupPasswordConfirm.value = '';
    
    // Automatski prebaci na Login formu nakon 2 sekunde
    setTimeout(() => {
        loginTab.click();
    }, 2000);
});

/**
 * PRIJAVA - Kada korisnik klikne "Prijavi se"
 */
loginBtn.addEventListener('click', () => {
    const username = loginUsername.value.trim();
    const password = loginPassword.value;
    
    // VALIDACIJA: Provjeri da li su polja popunjena
    if (!username || !password) {
        showMessage(loginMessage, '❌ Molimo unesite korisničko ime i lozinku!', 'error');
        return;
    }
    
    // Provjeri da li su podaci tačni
    if (validateLogin(username, password)) {
        showMessage(loginMessage, `✅ Dobrodošli, ${username}! Uspješno ste prijavljeni.`, 'success');
        
        // Očisti formu
        loginUsername.value = '';
        loginPassword.value = '';
        
        // Ovdje bi u pravom sistemu redirektovali korisnika na novu stranicu
        console.log('Korisnik uspješno prijavljen:', username);
    } else {
        showMessage(loginMessage, '❌ Pogrešno korisničko ime ili lozinka!', 'error');
    }
});

/**
 * ADMIN PANEL - Prikaži sve registrovane korisnike
 */
showUsersBtn.addEventListener('click', () => {
    const users = getUsers();
    
    if (users.length === 0) {
        usersList.innerHTML = '<p style="color: #999; text-align: center;">Nema registrovanih korisnika.</p>';
        return;
    }
    
    // Kreiraj HTML za prikaz svakog korisnika
    let html = `<h4 style="margin-bottom: 15px;">Ukupno korisnika: ${users.length}</h4>`;
    
    users.forEach((user, index) => {
        html += `
            <div class="user-item">
                <strong>🧑 Korisnik ${index + 1}</strong>
                <p><strong>Korisničko ime:</strong> ${user.username}</p>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Lozinka:</strong> ${user.password} <em>(u realnom sistemu bi bila sakrivena!)</em></p>
                <p><strong>Registrovan:</strong> ${user.createdAt}</p>
            </div>
        `;
    });
    
    usersList.innerHTML = html;
});

/**
 * ADMIN PANEL - Obriši sve korisnike
 */
clearUsersBtn.addEventListener('click', () => {
    // Traži potvrdu od korisnika prije brisanja
    if (confirm('Da li ste sigurni da želite obrisati SVE korisnike?')) {
        localStorage.removeItem('users');
        usersList.innerHTML = '<p style="color: green; text-align: center;">✅ Svi korisnici su obrisani!</p>';
        
        console.log('Svi korisnici obrisani iz localStorage');
    }
});

// ========================================
// DODATNE FUNKCIJE - Za demonstraciju
// ========================================

/**
 * Omogućava prijavu pritiskom na Enter
 */
loginPassword.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        loginBtn.click();
    }
});

signupPasswordConfirm.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        signupBtn.click();
    }
});

// ========================================
// INICIJALIZACIJA - Kod koji se izvršava odmah
// ========================================

// Ispiši u konzolu koliko korisnika ima u sistemu
console.log('🚀 Aplikacija pokrenuta!');
console.log('📊 Broj registrovanih korisnika:', getUsers().length);

// Kreiraj demo korisnika ako nema nijednog (samo za testiranje)
if (getUsers().length === 0) {
    console.log('ℹ️ Kreiram demo korisnika za testiranje...');
    
    const demoUser = {
        username: 'profesor',
        email: 'profesor@skola.com',
        password: 'test123',
        createdAt: new Date().toLocaleString('sr-RS')
    };
    
    saveUsers([demoUser]);
    console.log('✅ Demo korisnik kreiran! Username: profesor, Password: test123');
}
