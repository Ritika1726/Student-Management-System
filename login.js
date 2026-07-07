function login() {

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let correctEmail = "riyaritika989@gmail.com";
    let correctPassword = "riyaaa1267";

    if (email === correctEmail && password === correctPassword) {

        alert("Login Successful!");
        window.location.href = "index.html";

    } else {

        alert("Invalid Email or Password!");

    }
}