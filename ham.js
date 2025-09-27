function vivivuvi() {
    const url = `https://dummyjson.com/products?limit=20`;
    fetch(url)
        .then(rs => rs.json())
        .then(function(data) {
            var list = data.products; 
            var vivivuvi_html = `<div class="row row-cols-1 row-cols-md-4 g-4">`;

            for (var i = 0; i < list.length; i++) {
                let product = list[i];

                // Tính rating
                let rating = Math.floor(product.rating); 
                let stars = "⭐".repeat(rating);
                let emptyStars = "☆".repeat(5 - rating);

                // Tính giá sau giảm
                let discountedPrice = product.price;
                let saleBadge = '';
                if(product.discountPercentage && product.discountPercentage > 0) {
                    discountedPrice = (product.price * (100 - product.discountPercentage) / 100).toFixed(2);
                    saleBadge = `<span class="badge bg-danger position-absolute top-0 start-0 m-2">SALE</span>`;
                }

                vivivuvi_html += `
                    <div class="col">
                        <div class="product-card position-relative p-3 border rounded shadow-sm text-center">
                            ${saleBadge}
                            <img src="${product.thumbnail}" 
                                 class="img-fluid mb-3" 
                                 alt="${product.title}">
                            <h5>${product.title}</h5>
                            <p>
                                <span class="text-muted text-decoration-line-through me-2">$${product.price}</span>
                                <span class="text-primary fw-bold">$${discountedPrice}</span>
                            </p>
                            <div class="star-rating mb-2">${stars}${emptyStars}</div>
                            <button class="btn btn-outline-dark mt-2">
                                ADD TO CART
                            </button>
                        </div>
                    </div>
                `;
            }

            vivivuvi_html += `</div>`;
            document.getElementById("vivivuvi").innerHTML = vivivuvi_html;
        });
}
vivivuvi();
