function showSeats() {
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const address = document.getElementById("address").value;
    const from = document.getElementById("fromCity").value;
    const to = document.getElementById("toCity").value;

    if (!name || !phone || !address || !from || !to) {
        alert("⚠️ Please fill all text boxes and select cities.");
        return;
    }

    if (from === to) {
        alert("⚠️ From and To city cannot be same.");
        return;
    }

    const layout = document.getElementById("busLayout");
    layout.innerHTML = "";
    selectedSeats = [];

    // Real bus style seat layout: 2 seats | aisle | 2 seats
    for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 5; col++) {
            // middle gap for walkway
            if (col === 2) {
                let gap = document.createElement("div");
                gap.classList.add("gap");
                layout.appendChild(gap);
                continue;
            }

            let seatNo = row * 4 + (col < 2 ? col + 1 : col);
            let seat = document.createElement("div");
            seat.classList.add("seat");
            seat.innerText = seatNo;

            seat.onclick = function () {
                seat.classList.toggle("selected");

                if (selectedSeats.includes(seatNo)) {
                    selectedSeats = selectedSeats.filter(s => s !== seatNo);
                } else {
                    selectedSeats.push(seatNo);
                }
            };

            layout.appendChild(seat);
        }
    }
}


function confirmBooking() {
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const address = document.getElementById("address").value;
    const from = document.getElementById("fromCity").value;
    const to = document.getElementById("toCity").value;
    const date = document.getElementById("travelDate").value;
     
    if (selectedSeats.length === 0) {
        alert("⚠️ Please select at least one seat.");
        return;
    }

 const busNumber = "KA-05-BS-2026";

    document.getElementById("result").innerHTML = `
        <h3>✅ Booking Successful</h3>
        <p><strong>Bus Number:</strong> ${busNumber}</p>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Address:</strong> ${address}</p>
        <p><strong>Route:</strong> ${from} ➜ ${to}</p>
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Seats:</strong> ${selectedSeats.join(", ")}</p>
        <p><strong>Total Fare:</strong> ₹${selectedSeats.length * 450}</p>
    `;


    alert("🎉 Ticket booked successfully for " + name);
}

