const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const skorElement = document.getElementById('skor');
const tombolMainLagi = document.getElementById('tombolMainLagi');
const tombolKeluar = document.getElementById('tombolKeluar');

const ukuranSel = 20;
const lebarCanvas = canvas.width;
const tinggiCanvas = canvas.height;
let skor = 0;
let ular = [{ x: 200, y: 200 }];
let makanan = {};
let arah = 'kanan';
let gameBerakhir = false;
let gameLoop;

function buatMakanan() {
    makanan = {
        x: Math.floor(Math.random() * (lebarCanvas / ukuranSel)) * ukuranSel,
        y: Math.floor(Math.random() * (tinggiCanvas / ukuranSel)) * ukuranSel
    };
}

function gambar() {
    ctx.fillStyle = '#333';
    ctx.fillRect(0, 0, lebarCanvas, tinggiCanvas);

    ctx.fillStyle = 'lime';
    ular.forEach(bagian => {
        ctx.fillRect(bagian.x, bagian.y, ukuranSel, ukuranSel);
    });

    ctx.fillStyle = 'red';
    ctx.fillRect(makanan.x, makanan.y, ukuranSel, ukuranSel);
}

function gerak() {
    const kepalaBaru = { x: ular[0].x, y: ular[0].y };

    switch (arah) {
        case 'atas':
            kepalaBaru.y -= ukuranSel;
            break;
        case 'bawah':
            kepalaBaru.y += ukuranSel;
            break;
        case 'kiri':
            kepalaBaru.x -= ukuranSel;
            break;
        case 'kanan':
            kepalaBaru.x += ukuranSel;
            break;
    }

    // Cek tabrakan dengan tembok
    if (kepalaBaru.x < 0 || kepalaBaru.x >= lebarCanvas || kepalaBaru.y < 0 || kepalaBaru.y >= tinggiCanvas) {
        gameBerakhir = true;
        alert('Game Over! Ular menabrak tembok. Skor Anda: ' + skor);
        clearInterval(gameLoop);
        return;
    }

    // Cek tabrakan dengan diri sendiri
    for (let i = 1; i < ular.length; i++) {
        if (kepalaBaru.x === ular[i].x && kepalaBaru.y === ular[i].y) {
            ular.unshift(kepalaBaru); // Tambah panjang ular
            skor += 5; // Berikan skor untuk tabrakan
            skorElement.textContent = `Skor: ${skor}`;
            gambar(); // Gambar ulang segera
            return;
        }
    }

    ular.unshift(kepalaBaru);

    // Cek jika memakan makanan
    if (kepalaBaru.x === makanan.x && kepalaBaru.y === makanan.y) {
        skor += 10;
        skorElement.textContent = `Skor: ${skor}`;
        buatMakanan();
    } else {
        ular.pop();
    }

    gambar();
}

function mulaiPermainan() {
    skor = 0;
    skorElement.textContent = `Skor: ${skor}`;
    ular = [{ x: 200, y: 200 }];
    arah = 'kanan';
    gameBerakhir = false;
    buatMakanan();
    clearInterval(gameLoop);
    gameLoop = setInterval(gerak, 100);
}

tombolMainLagi.addEventListener('click', () => {
    mulaiPermainan();
});

tombolKeluar.addEventListener('click', () => {
    alert('Terima kasih telah bermain!');
    window.close();
});

document.addEventListener('keydown', e => {
    if (gameBerakhir) return;
    switch (e.key) {
        case 'ArrowUp':
            if (arah !== 'bawah') arah = 'atas';
            break;
        case 'ArrowDown':
            if (arah !== 'atas') arah = 'bawah';
            break;
        case 'ArrowLeft':
            if (arah !== 'kanan') arah = 'kiri';
            break;
        case 'ArrowRight':
            if (arah !== 'kiri') arah = 'kanan';
            break;
    }
});

// Inisialisasi awal
mulaiPermainan();