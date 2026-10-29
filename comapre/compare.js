
const cars = [
    { name: "BMW M4", price: 9000000, rent: 15000 },
    { name: "Audi R8", price: 20000000, rent: 25000 },
    { name: "Mercedes AMG GT", price: 15000000, rent: 20000 },
    { name: "Lamborghini Huracan", price: 40000000, rent: 50000 },
    { name: "Ferrari 488", price: 35000000, rent: 45000 },
    { name: "Mahindra Thar", price: 1299000, rent: 3500 },
    { name: "Mahindra Thar ROXX", price: 1800000, rent: 4500 },
    { name: "Mahindra XUV700", price: 2400000, rent: 4000 },
    { name: "Mahindra Scorpio N", price: 2000000, rent: 3800 },
    { name: "Toyota Innova Crysta", price: 2600000, rent: 4500 },
    { name: "Toyota Fortuner", price: 3800000, rent: 6000 },
    { name: "Hyundai Creta", price: 1800000, rent: 2800 },
    { name: "Hyundai Verna", price: 1700000, rent: 2500 },
    { name: "Maruti Suzuki Ertiga", price: 1300000, rent: 2200 },
    { name: "Tata Nexon", price: 1500000, rent: 2500 },
    { name: "Tata Harrier", price: 2500000, rent: 3500 },
    { name: "Tata Safari", price: 2800000, rent: 4000 },
    { name: "Tata Punch", price: 1000000, rent: 2000 },
    { name: "Hyundai Venue", price: 1400000, rent: 2500 },
    { name: "Hyundai Alcazar", price: 2200000, rent: 3500 },
    { name: "Toyota Innova Hycross", price: 3200000, rent: 5000 },
    { name: "Kia Seltos", price: 1800000, rent: 2800 },
    { name: "Kia Sonet", price: 1300000, rent: 2200 },
    { name: "MG Hector", price: 2300000, rent: 3500 },
    { name: "Range Rover Sport", price: 12000000, rent: 18000 },
    { name: "Porsche 911", price: 25000000, rent: 30000 },
    { name: "Rolls Royce Phantom", price: 100000000, rent: 100000 }
];

const car1Select = document.getElementById("car1");
const car2Select = document.getElementById("car2");
const result = document.getElementById("result");
const message = document.getElementById("message");

function formatPrice(amount) {
    return "₹" + amount.toLocaleString("en-IN");
}

function loadCars() {
    cars.forEach((car) => {
        [car1Select, car2Select].forEach((select) => {
            const option = document.createElement("option");
            option.value = car.name;
            option.textContent = car.name;
            select.appendChild(option);
        });
    });
}

function compareCars() {
    const name1 = car1Select.value;
    const name2 = car2Select.value;

    result.innerHTML = "";
    message.textContent = "";

    if (!name1 || !name2) {
        message.textContent = "Please select both cars.";
        return;
    }

    if (name1 === name2) {
        message.textContent = "Please select two different cars.";
        return;
    }

    const firstCar = cars.find(car => car.name === name1);
    const secondCar = cars.find(car => car.name === name2);

    if (!firstCar || !secondCar) {
        message.textContent = "Car details not found.";
        return;
    }

    result.innerHTML = `
        <div class="comparison-grid">
            ${createCarCard(firstCar)}
            ${createCarCard(secondCar)}
        </div>
    `;
}

function createCarCard(car) {
    return `
        <div class="car-result">
            <h2>${car.name}</h2>
            <div class="detail">
                <strong>Purchase Price</strong>
                <span class="price">${formatPrice(car.price)}</span>
            </div>
            <div class="detail">
                <strong>Rental Price Per Day</strong>
                <span class="price">${formatPrice(car.rent)}</span>
            </div>
        </div>
    `;
}

function clearComparison() {
    car1Select.value = "";
    car2Select.value = "";
    result.innerHTML = "";
    message.textContent = "";
}

loadCars();
