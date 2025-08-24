//  async function convertCurrency() {
//       const amount = document.getElementById("amount").value;
//       const from = document.getElementById("from").value;
//       const to = document.getElementById("to").value;

//       const API_KEY = "e759274a858c4af911a13c75"; 
//       const url = `https://v6.exchangerate-api.com/v6/${API_KEY}/pair/${from}/${to}/${amount}`;

//       try {
//         const res = await fetch(url);
//         const data = await res.json();

//         if (data.result === "success") {
//           document.getElementById("result").innerText =
//             `${amount} ${from} = ${data.conversion_result} ${to}`;
//         } else {
//           document.getElementById("result").innerText = "Error: " + data['error-type'];
//         }
//       } catch (error) {
//         document.getElementById("result").innerText = "API fetch error!";
//       }
//     }

// Currency list (50 approx)
const currencies = ["USD", "EUR", "PKR", "INR", "GBP", "AUD", "CAD", "CNY", "JPY", "AED",
"AFN","ALL","AMD","ANG","AOA","ARS","AZN","BAM","BDT","BGN","BHD",
"BND","BOB","BRL","BTN","BYN","CHF","CLP","COP","CRC","CZK","DKK",
"DZD","EGP","HKD","HUF","IDR","ILS","IQD","IRR","ISK","JOD","KES",
"KRW","KWD","LBP","LKR","MAD","MYR","NOK","NZD","OMR","PHP","PLN"];

// Populate select options
function populateSelect(id) {
  const select = document.getElementById(id);
  currencies.forEach(cur => {
    const option = document.createElement("option");
    option.value = cur;
    option.textContent = cur;
    select.appendChild(option);
  });
}
populateSelect("from");
populateSelect("to");

// Default values
document.getElementById("from").value = "USD";
document.getElementById("to").value = "PKR";

// Convert Function
async function convertCurrency() {
  const amount = document.getElementById("amount").value;
  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;

  const API_KEY = "e759274a858c4af911a13c75"; // apni API key
  const url = `https://v6.exchangerate-api.com/v6/${API_KEY}/pair/${from}/${to}/${amount}`;

  if (!amount || amount <= 0) {
    Swal.fire("⚠️ Invalid Amount", "Please enter a valid amount!", "warning");
    return;
  }

  if (from === to) {
    Swal.fire("ℹ️ Same Currency", "Please select different currencies!", "info");
    return;
  }

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.result === "success") {
      const msg = `${amount} ${from} = ${data.conversion_result} ${to}`;
      document.getElementById("result").innerText = msg;
      Swal.fire("✅ Conversion Successful", msg, "success");
    } else {
      Swal.fire("❌ Error", data["error-type"], "error");
    }
  } catch (error) {
    Swal.fire("🚨 API Error", "Failed to fetch conversion data!", "error");
  }
}
