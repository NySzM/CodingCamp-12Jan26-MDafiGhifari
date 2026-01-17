// Memanggil fungsi WelcomeMessage saat halaman dimuat
WelcomeMessage();

function WelcomeMessage() {
        // Menampilkan prompt untuk meminta nama pengguna
    let userResponse = prompt("Please enter your name:");

    // Jika pengguna menekan "Cancel" atau memasukkan string kosong, gunakan "Guest" sebagai nama default
    if (userResponse === null || userResponse.trim() === "") {


        userResponse = "Guest";
    
        // Mengubah teks dalam elemen dengan id "welcome-speech"
        document.getElementById("welcome-speech").innerText = 'Hi ' + userResponse + ', Welcome to DG Website!';

    } else {
        // Mengubah teks dalam elemen dengan id "welcome-speech"
        document.getElementById("welcome-speech").innerText = 'Hi ' + userResponse + ', Welcome to DG Website!';
    }       

}
