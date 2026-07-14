const plans = [
  {
    title: "Free Plan",
    image: "./assets/images/png/Free.png",
    price: "Free",
    month: "",
    features: [
      "Unlimited Bandwidth",
      "Encrypted Connection",
      "No Traffic Logs",
      "Works on All Devices"
    ]
  },

  {
    title: "Standard Plan",
    image: "./assets/images/png/Free.png",
    price: "$9",
    month: "/ mo",
    features: [
      "Unlimited Bandwidth",
      "Encrypted Connection",
      "Yes Traffic Logs",
      "Works on All Devices",
      "Connect Anywhere"
    ]
  },

  {
    title: "Premium Plan",
    image: "./assets/images/png/Free.png",
    price: "$12",
    month: "/ mo",
    features: [
      "Unlimited Bandwidth",
      "Encrypted Connection",
      "Yes Traffic Logs",
      "Works on All Devices",
      "Connect Anywhere",
      "Get New Features"
    ]
  }
];

const container = document.getElementById("pricing-cards");

container.innerHTML = plans.map(plan => `
<div class="plan d-flex flex-column align-items-center">

    <img width="145" height="165" src="${plan.image}" class="plan-img">

    <h3 class="title">${plan.title}</h3>

    <ul class="p-0">

    ${plan.features.map(item => `
        <li class=" d-flex align-items-center">
            <img src="./assets/images/svg/tick.svg">
            ${item}
        </li>
    `).join("")}

    </ul>

    <div class="price-box">

        <h2 class="free">${plan.price}
            <span>${plan.month}</span>
        </h2>

        <button class="select fw-bold">Select</button>

    </div>

</div>
`).join("");