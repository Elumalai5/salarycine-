
    function addEntry() {
      const date = dateEl.value;
      const location = locationEl.value;
      const inTime = inTimeEl.value;
      const outTime = outTimeEl.value;
      const salary = salaryEl.value;
      const status = statusEl.value;

      if (!date || !location || !inTime || !outTime || !salary) {
        alert('Please fill all fields');
        return;
      }

      const tr = document.createElement('tr');
      tr.className = status;
      tr.innerHTML = `
        <td>${date}</td>
        <td>${location}</td>
        <td>${inTime}</td>
        <td>${outTime}</td>
        <td>${salary}</td>
        <td>${status}</td>
        <td class="actions"><button class="delete" onclick="this.closest('tr').remove()">Delete</button></td>
      `;
      tableBody.appendChild(tr);

      dateEl.value = locationEl.value = inTimeEl.value = outTimeEl.value = salaryEl.value = '';
    }

    function downloadCSV() {
      let csv = 'Date,Location,In-Time,Out-Time,Salary,Status\n';
      document.querySelectorAll('#salaryTable tbody tr').forEach(row => {
        const cols = row.querySelectorAll('td');
        csv += `${cols[0].innerText},${cols[1].innerText},${cols[2].innerText},${cols[3].innerText},${cols[4].innerText},${cols[5].innerText}\n`;
      });
      const blob = new Blob([csv], { type: 'text/csv' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'salary_statement.csv';
      a.click();
    }

    const dateEl = document.getElementById('date');
    const locationEl = document.getElementById('location');
    const inTimeEl = document.getElementById('inTime');
    const outTimeEl = document.getElementById('outTime');
    const salaryEl = document.getElementById('salary');
    const statusEl = document.getElementById('status');
    function searchByDate() {
      const searchDate = document.getElementById('searchDate').value;
      document.querySelectorAll('#salaryTable tbody tr').forEach(row => {
        const rowDate = row.children[0].innerText;
        row.style.display = (!searchDate || rowDate === searchDate) ? '' : 'none';
      });
    }

    function resetSearch() {
      document.getElementById('searchDate').value = '';
      document.querySelectorAll('#salaryTable tbody tr').forEach(row => row.style.display = '');
    }

    const tableBody = document.querySelector('#salaryTable tbody');
