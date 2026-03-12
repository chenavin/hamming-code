let data = [0, 0, 1, 1];
let errorBit = 4; // Default based on screenshot

function update() {
    // 1. Calculate Parity
    const q1 = (data[0] + data[1] + data[3]) % 2;
    const q2 = (data[0] + data[2] + data[3]) % 2;
    const q3 = (data[1] + data[2] + data[3]) % 2;

    // Update data rows
    for (let i = 0; i < 4; i++) {
        document.getElementById(`d${i + 1}`).textContent = data[i];
    }

    document.getElementById('calc-q1-d1').textContent = data[0];
    document.getElementById('calc-q1-d2').textContent = data[1];
    document.getElementById('calc-q1-d4').textContent = data[3];
    document.getElementById('q1').textContent = q1;

    document.getElementById('calc-q2-d1').textContent = data[0];
    document.getElementById('calc-q2-d3').textContent = data[2];
    document.getElementById('calc-q2-d4').textContent = data[3];
    document.getElementById('q2').textContent = q2;

    document.getElementById('calc-q3-d2').textContent = data[1];
    document.getElementById('calc-q3-d3').textContent = data[2];
    document.getElementById('calc-q3-d4').textContent = data[3];
    document.getElementById('q3').textContent = q3;

    // 2. Transmitted Word
    const cw = [q1, q2, data[0], q3, data[1], data[2], data[3]];
    for (let i = 0; i < 7; i++) {
        document.getElementById(`t${i + 1}`).textContent = cw[i];
    }

    // 3. Add Error
    const rx = [...cw];
    if (errorBit > 0) {
        rx[errorBit - 1] = 1 - rx[errorBit - 1]; // flip bit
    }

    // Update Received Word Top Row
    for (let i = 0; i < 7; i++) {
        document.getElementById(`r${i + 1}`).textContent = rx[i];
    }

    // 4. Parity Checks
    const pc1 = (rx[0] + rx[2] + rx[4] + rx[6]) % 2;
    document.getElementById('c1-r1').textContent = rx[0];
    document.getElementById('c1-r3').textContent = rx[2];
    document.getElementById('c1-r5').textContent = rx[4];
    document.getElementById('c1-r7').textContent = rx[6];
    document.getElementById('pc1').textContent = pc1;

    const pc2 = (rx[1] + rx[2] + rx[5] + rx[6]) % 2;
    document.getElementById('c2-r2').textContent = rx[1];
    document.getElementById('c2-r3').textContent = rx[2];
    document.getElementById('c2-r6').textContent = rx[5];
    document.getElementById('c2-r7').textContent = rx[6];
    document.getElementById('pc2').textContent = pc2;

    const pc3 = (rx[3] + rx[4] + rx[5] + rx[6]) % 2;
    document.getElementById('c3-r4').textContent = rx[3];
    document.getElementById('c3-r5').textContent = rx[4];
    document.getElementById('c3-r6').textContent = rx[5];
    document.getElementById('c3-r7').textContent = rx[6];
    document.getElementById('pc3').textContent = pc3;

    // 5. Error check Syndrome
    document.getElementById('ec3').textContent = pc3;
    document.getElementById('ec2').textContent = pc2;
    document.getElementById('ec1').textContent = pc1;

    const syndrome = pc3 * 4 + pc2 * 2 + pc1 * 1;
    document.getElementById('syndrome-dec').textContent = syndrome;

    // 6. Corrected word
    const cor = [...rx];
    if (syndrome > 0) {
        cor[syndrome - 1] = 1 - cor[syndrome - 1]; // flip the error bit back
    }

    for (let i = 0; i < 7; i++) {
        const cel = document.getElementById(`cw${i + 1}`);
        cel.textContent = cor[i];
        if (syndrome === i + 1) {
            cel.classList.add('text-red');
        } else {
            cel.classList.remove('text-red');
        }
    }
}

// Event Listeners
for (let i = 0; i < 4; i++) {
    document.getElementById(`d${i + 1}`).addEventListener('click', () => {
        data[i] = 1 - data[i]; // toggle data bit
        update();
    });
}

document.querySelectorAll('.err-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.err-btn').forEach(b => b.classList.remove('active'));
        const target = e.currentTarget;
        target.classList.add('active');
        errorBit = parseInt(target.getAttribute('data-err'), 10);
        update();
    });
});

// Initial update to match default state
update();
