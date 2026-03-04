document.getElementById("registrationForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;

    let email = document.getElementById("email").value;

    let phone = document.getElementById("phone").value;

    if(name === "" || email === "" || phone === "") {

        document.getElementById("message").innerHTML = "Please fill all fields!";

        document.getElementById("message").style.color = "red";

    } else {

        document.getElementById("message").innerHTML = "Registration Successful!";

        document.getElementById("message").style.color = "green";

        

        document.getElementById("registrationForm").reset();

    }

});