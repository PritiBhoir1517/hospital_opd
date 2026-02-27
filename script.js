function userlogin(form) {
    // Prevent default form submission
    event.preventDefault();

    // Get the email and password from the form
    const email = form.userid.value;
    const password = form.usrpsw.value;

    // Hardcoded fake credentials (5 users)
    const credentials = [
        { email: "priti@gmail.com", password: "12345678" },
        { email: "vedant@gmail.com", password: "12341234" },
        { email: "sanjanad@gmail.com", password: "87654321" },
        { email: "sanjanak@gmail.com", password: "12344321" },
        { email: "umaade@gmail.com", password: "12345678" },
    ];

    // Check if the provided email and password match any of the credentials
    const user = credentials.find(cred => cred.email === email && cred.password === password);

    if (user) {
        alert("Login successful!");
        // You can redirect or perform further actions here
    } else {
        alert("Invalid email or password. Please try again.");
    }
}
