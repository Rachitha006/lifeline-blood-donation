// Mobile navigation

function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("show");
}


// Sample donors for demonstration

let donors = [
    {
        name: "Rahul",
        group: "O+",
        location: "Mangalore"
    },
    {
        name: "Ananya",
        group: "A+",
        location: "Udupi"
    },
    {
        name: "Kiran",
        group: "B+",
        location: "Mangalore"
    }
];


// Load saved donors from browser storage

let savedDonors = JSON.parse(
    localStorage.getItem("lifelineDonors")
) || [];

donors = donors.concat(savedDonors);


// Donor registration

document.getElementById("donorForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        let name = document.getElementById("name").value.trim();
        let group = document.getElementById("bloodGroup").value;
        let location = document.getElementById("location").value.trim();
        let phone = document.getElementById("phone").value.trim();

        if (!/^[6-9][0-9]{9}$/.test(phone)) {
            document.getElementById("message").textContent =
                "Please enter a valid 10-digit mobile number.";
            return;
        }

        let newDonor = {
            name: name,
            group: group,
            location: location
        };

        savedDonors.push(newDonor);

        localStorage.setItem(
            "lifelineDonors",
            JSON.stringify(savedDonors)
        );

        donors.push(newDonor);

        document.getElementById("message").textContent =
            "Thank you! Your demo registration was successful.";

        document.getElementById("donorForm").reset();
    }
);


// Search donors by blood group

function searchDonors() {

    let selectedGroup =
        document.getElementById("searchGroup").value;

    let results = document.getElementById("donorResults");

    results.innerHTML = "";

    if (selectedGroup === "") {
        results.innerHTML = "<p>Please select a blood group.</p>";
        return;
    }

    let filteredDonors = donors.filter(function(donor) {
        return donor.group === selectedGroup;
    });

    if (filteredDonors.length === 0) {
        results.innerHTML =
            "<p>No demo donors found for this blood group.</p>";
        return;
    }

    filteredDonors.forEach(function(donor) {

        let card = document.createElement("div");

        card.className = "donor-card";

        card.innerHTML = `
            <h3>${donor.name}</h3>
            <p>Blood Group: ${donor.group}</p>
            <p>Location: ${donor.location}</p>
        `;

        results.appendChild(card);
    });
}