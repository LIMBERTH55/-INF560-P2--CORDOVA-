const datosTuristicos = {
    "Casa de la Moneda": "La Real Casa de la Moneda es el monumento civil más importante de la colonia en América. Fue el centro mundial de acuñación de plata.",
    "Cerro Rico": "El Sumaj Orcko es el alma de Potosí. Sus minas han estado activas por más de 450 años, marcando la historia económica mundial.",
    "Salar de Uyuni": "Es el espejo natural más grande del mundo y la mayor reserva de litio. Un paisaje surrealista que debes visitar una vez en la vida."
};

document.addEventListener('DOMContentLoaded', () => {
    // Menú Responsive
    const menuBtn = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');
    menuBtn.onclick = () => navMenu.classList.toggle('active');

    // Modal
    const modal = document.getElementById('modal-info');
    document.querySelectorAll('.btn-info').forEach(btn => {
        btn.onclick = () => {
            const titulo = btn.parentElement.querySelector('h3').textContent;
            document.getElementById('modal-titulo').textContent = titulo;
            document.getElementById('modal-cuerpo').innerHTML = `<p style="margin-top:15px">${datosTuristicos[titulo]}</p>`;
            modal.style.display = 'block';
        };
    });

    document.querySelector('.close-btn').onclick = () => modal.style.display = 'none';
    window.onclick = (e) => { if(e.target == modal) modal.style.display = 'none'; };

    // LocalStorage para el formulario
    const form = document.getElementById('contact-form');
    form.onsubmit = (e) => {
        e.preventDefault();
        const nombre = document.getElementById('nombre').value;
        localStorage.setItem('visitante_reciente', nombre);
        alert(`¡Gracias ${nombre}! Hemos recibido tu consulta.`);
        form.reset();
    };
});