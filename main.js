const products = [

    { id: 2, name: "Caneta Personalizada", description: "Caneta com logo Sonhagro", image: "/assets/caneta.png" },
    { id: 3, name: "Agenda Corporativa", description: "Agenda anual Sonhagro", image: "/assets/agenda.png" },
    { id: 4, name: "Bolsa Sonhagro", description: "Bolsa oficial Sonhagro", image: "/assets/bolsa.png" },
    { id: 5, name: "Copo Térmico", description: "Copo térmico personalizado", image: "/assets/copo.png" },
    { id: 6, name: "Garrafa Squeeze", description: "Squeeze 500ml personalizado", image: "/assets/garrafa.png" },
    { id: 7, name: "Chaveiro Premium", description: "Chaveiro com logo Sonhagro", image: "/assets/chaveiro_.png" },
    { id: 8, name: "Abridor de Garrafa", description: "Abridor personalizado Sonhagro", image: "/assets/abridor de garrafa.png" },
    { id: 9, name: "Banner Roll-up", description: "Banner retrátil personalizado", image: "/assets/banner.png" },
    { id: 10, name: "Faixa Promocional", description: "Faixa promocional Sonhagro", image: "/assets/faixa.png" },
    { id: 11, name: "Outdoor", description: "Peça outdoor Sonhagro", image: "/assets/outdoor.png" },
    { id: 12, name: "Bandeira", description: "Bandeira promocional", image: "/assets/windBanner.png" },
    { id: 13, name: "Canivete", description: "Canivete personalizado", image: "/assets/canivete.png" },
    { id: 14, name: "Tábua", description: "Tábua personalizada", image: "/assets/tabua.png" },
    { id: 15, name: "Adesivação de Carro", description: "Envelopamento/adesivação de veículo", image: "/assets/carro .png" },
    { id: 16, name: "Cartão de Visita", description: "Cartão de visita Sonhagro", image: "/assets/cartao.png" },

    { id: 18, name: "Panfleto", description: "Panfleto promocional Sonhagro", image: "/assets/panfleto.png" }
    ,{ id: 19, name: "Agenda 3", description: "Versão adicional da agenda Sonhagro", image: "/assets/agenda 3.png" }
    ,{ id: 20, name: "Fachada São Mateus", description: "Fachada de unidade Sonhagro", image: "/assets/fachada.png" }
    ,{ id: 21, name: "Camisas Uniforme", description: "Camisas de uniforme Sonhagro", image: "/assets/camisas-uniforme.png" }
    ,{ id: 22, name: "Uniforme Social", description: "Uniforme social Sonhagro", image: "/assets/uniforme-social.png" }
    ,{ id: 23, name: "Chaveiro Resina", description: "Chaveiro em resina Sonhagro", image: "/assets/chaveiro-resina.png" }
    ,{ id: 24, name: "Arte Sem Título", description: "Arte gráfica Sonhagro", image: "/assets/Sem Título-1.png" }
    ,{ id: 25, name: "Arte SSSS", description: "Arte gráfica Sonhagro", image: "/assets/ssss.png" }
];

function renderProducts(list) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    const items = list || products;

    items.forEach(product => {
        const waUrl = 'https://wa.me/?text=' + encodeURIComponent('Quero saber mais sobre: ' + product.name);
        const productCard = `
            <div class="col-lg-2 col-md-3 col-sm-6">
                <div class="product-card">
                    <div class="product-image-wrapper">
                        <img loading="lazy" src="${product.image}" alt="${product.name}" class="product-image">
                        <div class="product-overlay">
                            <div class="overlay-actions">
                                <a href="javascript:void(0)" class="overlay-action" onclick="openModal(${product.id})"><i class="fas fa-search-plus"></i></a>
                                <a href="${waUrl}" target="_blank" rel="noopener" class="overlay-action"><i class="fab fa-whatsapp"></i></a>
                            </div>
                        </div>
                    </div>
                    <div class="product-info">
                        <h3 class="product-title">${product.name}</h3>
                        <p class="product-description">${product.description}</p>
                    </div>
                </div>
            </div>
        `;

        productsGrid.innerHTML += productCard;
    });
}

function applyFilters() {
    const q = (document.getElementById('searchInput')?.value || '').toLowerCase();
    const sort = document.getElementById('sortSelect')?.value || 'name-asc';
    let filtered = products.filter(p => {
        const text = (p.name + ' ' + p.description).toLowerCase();
        return text.includes(q);
    });
    if (sort === 'name-asc') {
        filtered = filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === 'name-desc') {
        filtered = filtered.sort((a, b) => b.name.localeCompare(a.name));
    }
    renderProducts(filtered);
    const info = document.getElementById('resultsInfo');
    if (info) info.textContent = filtered.length + ' itens encontrados';
}

function openModal(productId) {
    const product = products.find(p => p.id === productId);
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');

    modalImage.src = product.image;
    modalTitle.textContent = product.name;
    modalDescription.textContent = product.description;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('imageModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

document.addEventListener('click', function(event) {
    const modal = document.getElementById('imageModal');
    if (event.target === modal) {
        closeModal();
    }
});

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    const si = document.getElementById('searchInput');
    const ss = document.getElementById('sortSelect');
    if (si) si.addEventListener('input', applyFilters);
    if (ss) ss.addEventListener('change', applyFilters);
    applyFilters();
    const btt = document.getElementById('backToTop');
    if (btt) {
        btt.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        window.addEventListener('scroll', function() {
            if (window.scrollY > 200) btt.classList.add('visible'); else btt.classList.remove('visible');
        });
    }
});
