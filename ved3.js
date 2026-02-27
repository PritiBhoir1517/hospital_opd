function showMsg(event) {
    event.preventDefault(); // Prevent default form submission

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.querySelector('input[name="subject"]').value;
    const number = document.getElementById('number').value;
    const department = document.querySelector('select[name="Department"]').value;
    const date = document.querySelector('input[type="date"]').value;
    const time = document.querySelector('select[name="Time"]').value;

    // Store the appointment details (optional)
    const appointmentDetails = `
        Name: ${name}<br>
        Email: ${email}<br>
        Purpose: ${subject}<br>
        Mobile: ${number}<br>
        Doctor: ${department}<br>
        Date: ${date}<br>
        Time: ${time}<br>
        your appoinment has been booked 
    `;

    // Display modal
    document.getElementById('appointmentModal').style.display = 'block';
    document.querySelector('.modal-content p').innerHTML = appointmentDetails;

    // Clear the form fields
    document.getElementById('myForm').reset();
}

function closeModal() {
    document.getElementById('appointmentModal').style.display = 'none';
}
