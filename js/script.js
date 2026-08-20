/* =============================================
   ДНЕВНИК ХАРЛЕЕВОДА — Motorcycle Interactivity
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
    initBikeParts();
    initPartsList();
});

function initBikeParts() {
    const svgParts = document.querySelectorAll('.bike-part');
    const tooltip = document.getElementById('tooltip');
    const tooltipName = tooltip.querySelector('.tooltip-name');
    const svgContainer = document.querySelector('.schematic-container');

    svgParts.forEach(part => {
        const label = part.getAttribute('data-label');

        part.addEventListener('mouseenter', (e) => {
            tooltipName.textContent = label;
            tooltip.classList.add('visible');
            highlightPart(part.getAttribute('data-part'));
        });

        part.addEventListener('mousemove', (e) => {
            const rect = svgContainer.getBoundingClientRect();
            let x = e.clientX - rect.left + 15;
            let y = e.clientY - rect.top - 10;

            if (x + 180 > rect.width) x = x - 200;
            if (y < 0) y = 10;

            tooltip.style.left = x + 'px';
            tooltip.style.top = y + 'px';
        });

        part.addEventListener('mouseleave', () => {
            tooltip.classList.remove('visible');
            clearHighlight();
        });

        part.addEventListener('click', () => {
            selectPart(part.getAttribute('data-part'));
        });
    });
}

function initPartsList() {
    const items = document.querySelectorAll('.part-item');

    items.forEach(item => {
        item.addEventListener('mouseenter', () => {
            highlightPart(item.getAttribute('data-part'));
        });

        item.addEventListener('mouseleave', () => {
            clearHighlight();
        });

        item.addEventListener('click', () => {
            selectPart(item.getAttribute('data-part'));
        });
    });
}

function highlightPart(partId) {
    const svgParts = document.querySelectorAll('.bike-part');
    const listItems = document.querySelectorAll('.part-item');

    svgParts.forEach(p => {
        if (p.getAttribute('data-part') === partId) {
            p.classList.add('active');
            p.classList.remove('dimmed');
        } else {
            p.classList.add('dimmed');
            p.classList.remove('active');
        }
    });

    listItems.forEach(item => {
        if (item.getAttribute('data-part') === partId) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

function clearHighlight() {
    const svgParts = document.querySelectorAll('.bike-part');
    const listItems = document.querySelectorAll('.part-item');

    svgParts.forEach(p => {
        p.classList.remove('active', 'dimmed');
    });

    listItems.forEach(item => {
        item.classList.remove('active');
    });
}

function selectPart(partId) {
    const partNames = {
        'engine': 'Двигатель',
        'front-suspension': 'Передняя подвеска',
        'rear-suspension': 'Задняя подвеска',
        'fuel-tank': 'Топливный бак',
        'exhaust': 'Выхлопная система',
        'brakes': 'Тормозная система',
        'front-wheel': 'Переднее колесо',
        'rear-wheel': 'Заднее колесо',
        'seat': 'Седло',
        'handlebars': 'Руль',
        'headlight': 'Фара',
        'front-fender': 'Переднее крыло',
        'rear-fender': 'Заднее крыло',
        'engine-guard': 'Защита двигателя',
        'electrical': 'Электрика',
        'intake': 'Система впуска'
    };

    const panel = document.getElementById('notesPanel');
    const name = partNames[partId] || partId;

    panel.innerHTML = `
        <div class="notes-placeholder-inner" style="border-style: solid; border-color: var(--orange); text-align: left; padding: 30px;">
            <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 20px;">
                <div class="notes-icon" style="margin-bottom: 0; opacity: 1; color: var(--orange);">&#9881;</div>
                <div>
                    <h3 style="margin-bottom: 0;">${name}</h3>
                    <p style="margin-top: 2px; opacity: 0.5; font-size: 0.75rem;">HARLEY-DAVIDSON ROAD KING</p>
                </div>
            </div>
            <p style="color: var(--text-dim); line-height: 1.6;">
                Здесь будет заметка с данными о компоненте <strong style="color: var(--orange);">${name}</strong>.
                <br>Сюда можно добавить характеристики, фото, историю замен, заметки по обслуживанию.
            </p>
            <div style="margin-top: 20px; padding: 12px; background: var(--bg-dark); border-radius: 3px; border: 1px solid var(--border);">
                <code style="font-family: var(--font-body); font-size: 0.8rem; color: var(--text-dim);">part_id: "${partId}" &bull; status: pending &bull; notes: 0</code>
            </div>
        </div>
    `;

    panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
