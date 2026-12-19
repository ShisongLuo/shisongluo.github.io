
const papers = [
    [
        '2026',
        'High-BFOM GaN p-Channel MOSFETs Enabled by ALD Ga₂O₃ Gate Dielectric',
        'S. Luo et al. · Applied Physics Letters 129, 022106',
        'https://doi.org/10.1063/5.0337856'
    ],

    [
        '2026',
        'Thermal stability and phase transformation of conductive α-(AlₓGa₁₋ₓ)₂O₃/Ga₂O₃ heterostructure on sapphire substrates',
        'B. Li, S. Luo (equal contribution), et al. · Applied Physics Letters 128, 212112',
        'https://pubs.aip.org/aip/apl/article/128/21/212112/3392864'
    ],

    [
        '2025',
        'GaN Schottky-gate p-FET based on GaN-on-Si platform operational at high temperature',
        'S. Luo et al. · Physica Status Solidi A',
        'https://doi.org/10.1002/pssa.202400987'
    ],

    [
        '2024',
        'GaN based threshold switching behaviors at high temperatures enabled by interface engineering for harsh environment memory applications',
        'K. Fu, S. Luo (equal contribution), et al. · IEEE Transactions on Electron Devices 71, 1641',
        'https://ieeexplore.ieee.org/abstract/document/10278161'
    ],

    [
        '2023',
        'Investigation of vertical GaN-on-GaN p-n diode with regrown p-GaN for operation in Venus and other extreme environments',
        'S. Luo et al. · Applied Physics Letters 123, 243504',
        'https://pubs.aip.org/aip/apl/article/123/24/243504/2929404'
    ],

    [
        '2021',
        'Theoretical analysis of efficiency for vacuum photoelectric energy converters with plasmon-enhanced electron emitter',
        'S. Luo et al. · Journal of Applied Physics 130, 023104',
        'https://pubs.aip.org/aip/jap/article/130/2/023104/158615'
    ],

    [
        '2025',
        'High temperature AlGaN/GaN MISHEMT with W/AlON gate stack and Imax > 1 A/mm at 500 °C',
        'J. Niroula et al. · IEEE Electron Device Letters 46, 1477',
        'https://ieeexplore.ieee.org/abstract/document/11083610'
    ],

    [
        '2024',
        'High performance 2D electronic devices enabled by strong and tough two-dimensional polymer with ultra-low dielectric constant',
        'Q. Fang et al. · Nature Communications 15, 10780',
        'https://www.nature.com/articles/s41467-024-53935-6'
    ],

    [
        '2024',
        'High temperature stability of regrown and alloyed ohmic contacts to AlGaN/GaN heterostructure up to 500 °C',
        'J. Niroula et al. · Applied Physics Letters 124, 202103',
        'https://pubs.aip.org/aip/apl/article/124/20/202103/3293252'
    ]
];


// Display publications on the website

const root = document.querySelector('#papers');

for (const [year, title, detail, url] of papers) {

    const row = document.createElement('article');
    row.className = 'paper';

    const heading = document.createElement(url ? 'a' : 'strong');
    heading.textContent = title;

    if (url) {
        heading.href = url;
        heading.target = '_blank';
        heading.rel = 'noopener noreferrer';
    }

    const p = document.createElement('p');
    p.textContent = year + ' · ' + detail;

    row.append(heading, p);
    root.append(row);
}
