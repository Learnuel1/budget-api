// const descInput = document.getElementById("desc");
// const typeInput = document.getElementById("type");
// const AmountInput = document.getElementById("Amount")
// const submitBtn = document.getElementById("submitBtn");
// const available = document.getElementById("balance");
// const History = document.getElementById("items")
// let balance = 0;
// let items = 1;
// let transArr = [];
// const removeItem = (e) => {
//   const itemsId = Number(e.target.id);
//   const item = transArr.find(x => x.id === itemsId);
//   const otherItems = transArr.filter(x => x.id !== itemsId);
//   transArr = otherItems
//   if (item.type.toLowerCase() === 'income') {
//     balance -= item.Amount;
//   } else if (item.type.toLowerCase() === 'expense') {
//     balance += item.Amount;
//   }
//   available.textContent = `Balance $${balance.toFixed(2)}`;
//   if (balance > 0) available.classList.add("balance")
//   else available.classList.remove("balance")
//   const div = document.createElement("div")
//   History.innerHTML = "";
//   transArr.forEach((cur) => {
//     const div = document.createElement("div")

//     div.innerHTML = `
//     <span id="${cur.id}" class="item ${cur.type.toLowerCase() == 'income' ? 'balance' : 'item-Expense'}">${cur.desc} | ${cur.Amount.toFixed(2)} <button onclick = removeItem(event) id="${cur.id}" class="btn-item">-</button></span> `;
//     History.appendChild(div);
//   })

// }
// submitBtn.addEventListener("click", (e) => {
//   e.preventDefault();
//   const Amount = Number(AmountInput.value);
//   if (Amount <= 0) return alert("Invalid Amount")
//   if (typeInput.value.toLowerCase() !== 'income' && typeInput.value.toLowerCase() !== 'expense') return alert("Invalid Budget Type");
//   if (typeInput.value.toLowerCase() === 'income') {
//     balance += Amount;
//     if (balance > 0) available.classList.add("balance")
//     else available.classList.remove("balance")
//   } else if (typeInput.value.toLowerCase() === 'expense') {
//     balance -= Amount;
//     if (balance > 0) available.classList.add("balance")
//     else available.classList.remove("balance")
//   }
//   const transaction = {
//     desc: descInput.value,
//     type: typeInput.value,
//     Amount: Amount,
//     id: items
//   }
//   items++;
//   transArr.push(transaction);
//   available.textContent = `Balance $${balance.toFixed(2)}`;
//   const div = document.createElement("div")
//   div.innerHTML = `
//   <span id="${transaction.id}" class="item ${typeInput.value.toLowerCase() == 'income' ? 'balance' : 'item-Expense'}">${transaction.desc} | ${transaction.Amount.toFixed(2)} <button onclick = removeItem(event) id="${transaction.id}" class="btn-item">-</button></span> `;
//   History.appendChild(div);
//   typeInput.value = "select";
//   descInput.value = "";
//   AmountInput.value = "";
// })