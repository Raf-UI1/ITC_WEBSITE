let employees = [];

document.querySelector("#addBtn").addEventListener("click", () => {
    const name = document.getElementById('empName').value;
    const days = parseFloat(document.getElementById('daysWorked').value);
    const rate = parseFloat(document.getElementById('dailyRate').value);
    const deduction = parseFloat(document.getElementById('deduction').value);

    if (!name || isNaN(days) || isNaN(rate) || isNaN(deduction) || days < 0 || rate < 0 || deduction < 0) {
        alert('Please enter valid values for all fields.');
        return;
    }

    const grossPay = days * rate;
    const netPay = grossPay - deduction;

    employees.push({ name, days, rate, deduction, grossPay, netPay });
    updateTable();
    clearInputs();
});

document.querySelector("#deleteBtn").addEventListener("click", () => {
    const lineNumber = prompt('Enter the line number to delete:');
    const index = parseInt(lineNumber) - 1;

    if (isNaN(index) || index < 0 || index >= employees.length) {
        alert('Invalid line number.');
        return;
    }

    employees.splice(index, 1);
    updateTable();
});

function updateTable() {
    const tableBody = document.querySelector('#payrollTable tbody');
    tableBody.innerHTML = '';

    employees.forEach((emp, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${emp.name}</td>
            <td>${emp.days}</td>
            <td>${emp.rate.toFixed(2)}</td>
            <td>${emp.deduction.toFixed(2)}</td>
            <td>${emp.grossPay.toFixed(2)}</td>
            <td>${emp.netPay.toFixed(2)}</td>
        `;
        tableBody.appendChild(row);
    });
}

function clearInputs() {
    document.getElementById('empName').value = '';
    document.getElementById('daysWorked').value = '';
    document.getElementById('dailyRate').value = '';
    document.getElementById('deduction').value = '';
}
