// const baseUrl = 'http://localhost:5000/api';
const baseUrl = 'https://budget-app-dh3f.onrender.com/api';

 const routes = {
    get_transactions: "/transactions",
    add_transactions: "/transactions",
    delete_transactions: "/transactions",
}


let balance = 0;

async function addTransaction() {
  const desc = document.getElementById('desc').value;
  const type = document.getElementById('type').value;
  const amount = Number(document.getElementById('amount').value);

  if (!desc || !amount || type === "Select") {
    return alert("Enter all fields");
  }
  const list = document.getElementById('history-list');

  const div = document.createElement('div');
  
 // send data to backend
 const res = await fetch(`${baseUrl}${routes.add_transactions}`, {
    method: "POST",
    headers: { 'Content-Type': 'application/json'},
    body:JSON.stringify({description: desc, type, amount})
  })

    let result;
if( res.ok && res.status ===201){
     result = await res.json();

 

  div.className = 'history-item';

  div.innerHTML = `
    <span>${desc}</span>
    <span class="${type}">
      ${type === "income" ? "+" : "-"}₦${amount.toLocaleString()}
    </span>
    <button class="delete-btn small-btn">-</button>
  `;

  list.prepend(div);

  // update balance
  balance += type === "income" ? amount : -amount;
  document.getElementById("balance").innerText = "₦" + balance.toLocaleString();

  // clear inputs
  document.getElementById('desc').value = '';
  document.getElementById('amount').value = '';

}else {
    result = await res.json();
    alert(result.error);
}

  // handle delete
  div.querySelector(".delete-btn").addEventListener("click", () => {
    balance -= type === "income" ? amount : -amount;
    document.getElementById("balance").innerText = "₦" + balance.toLocaleString();
    div.remove();
  });

  
  
}