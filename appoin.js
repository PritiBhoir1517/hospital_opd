<script>
    const appointments = [];

    function showMsg(isSuccess) {
        if (isSuccess === 1) {
            document.querySelector('.successBox').style.display = 'none';
            return;
        }

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.querySelector('input[name="subject"]').value;
        const number = document.getElementById('number').value;
        const department = document.querySelector('select[name="Department"]').value;
        const date = document.querySelector('input[type="date"]').value;
        const time = document.querySelector('select[name="Time"]').value;

        // Store the appointment
        appointments.push({
            name,
            email,
            subject,
            number,
            department,
            date,
            time
        });

        // Display appointment details for the last 5 people
        const appointmentList = appointments.slice(-5).map((appt, index) => {
            return `
                <div>
                    <strong>Appointment ${index + 1}:</strong><br>
                    Name: ${appt.name}<br>
                    Email: ${appt.email}<br>
                    Purpose: ${appt.subject}<br>
                    Mobile: ${appt.number}<br>
                    Doctor: ${appt.department}<br>
                    Date: ${appt.date}<br>
                    Time: ${appt.time}<br>
                    <hr>
                </div>
            `;
        }).join('');

        // Show the success message
        document.querySelector('.successBox').innerHTML = `
            <button type="button" class="close" onclick="showMsg(1);">×</button>
            <strong style="font-size: 16px;">Congratulations!</strong>
            <span class="alert-link"> Your Appointment has been booked successfully.</span>
            <div>${appointmentList}</div>
        `;
        document.querySelector('.successBox').style.display = 'block';

        // Clear the form fields
        document.getElementById('myForm').reset();
    }
</script>
