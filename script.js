// ⚠️ THAY URL NÀY BẰNG URL APPS SCRIPT CỦA BẠN
const API_URL = 'https://script.google.com/macros/s/AKfycbyRsnQJyKDojai6QEGn-IjPOMAT4YK3QQGu5-uDAtqEqjEWVxvs9kHfe0-B28oSENKg/exec';

// --- Ping API ---
document.getElementById('btnPing').addEventListener('click', async function () {
    const btn = this;
    const result = document.getElementById('pingResult');
    const timeResult = document.getElementById('responseTime');

    btn.disabled = true;
    btn.textContent = 'Đang kết nối...';
    result.className = 'result show';
    result.textContent = '⏳ Đang gọi API...';

    const startTime = performance.now();

    try {
        const res = await fetch(`${API_URL}?action=ping`);
        const data = await res.json();
        const elapsed = (performance.now() - startTime).toFixed(0);

        result.className = 'result show success';
        result.textContent = JSON.stringify(data, null, 2);

        timeResult.className = 'result show success';
        timeResult.textContent = `Ping: ${elapsed}ms`;
    } catch (err) {
        result.className = 'result show error';
        result.textContent = '❌ Lỗi: ' + err.message;
    }

    btn.disabled = false;
    btn.textContent = 'Ping API';
});

// --- Get Data ---
document.getElementById('btnGetData').addEventListener('click', async function () {
    const btn = this;
    const result = document.getElementById('dataResult');
    const table = document.getElementById('dataTable');
    const tbody = table.querySelector('tbody');
    const timeResult = document.getElementById('responseTime');

    btn.disabled = true;
    btn.textContent = 'Đang tải...';
    result.className = 'result show';
    result.textContent = '⏳ Đang lấy dữ liệu...';
    table.classList.add('hidden');

    const startTime = performance.now();

    try {
        const res = await fetch(`${API_URL}?action=getData`);
        const data = await res.json();
        const elapsed = (performance.now() - startTime).toFixed(0);

        result.className = 'result show success';
        result.textContent = `✅ Nhận được ${data.data.length} sản phẩm`;

        // Render table
        tbody.innerHTML = '';
        data.data.forEach(item => {
            const tr = document.createElement('tr');
            tr.innerHTML = `<td>${item.id}</td><td>${item.name}</td><td>${item.status}</td>`;
            tbody.appendChild(tr);
        });
        table.classList.remove('hidden');

        timeResult.className = 'result show success';
        timeResult.textContent = `getData: ${elapsed}ms`;
    } catch (err) {
        result.className = 'result show error';
        result.textContent = '❌ Lỗi: ' + err.message;
    }

    btn.disabled = false;
    btn.textContent = 'Lấy Data';
});