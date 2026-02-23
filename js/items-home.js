fetch('products.json')
  .then(res => res.json())
  .then(data => {
    const swiperItemsSale = document.getElementById("swiper-items-sale");
    const swiperelec = document.getElementById("swiper-electronics");
    const swiperApp = document.getElementById("swiper-appliance");
    const swiperMobiles = document.getElementById("swiper-mobiles");

    data.forEach(product => {
      if (product.old_price) {
         const discount = Math.round(
          ((product.old_price - product.price) / product.old_price) * 100
        );
        swiperItemsSale.innerHTML += `
          <div class="swiper-slide product">
            <span class="sale-present">${discount} %</span>

            <div class="img-product">
              <a href="#"><img src="${product.img}"></a>
            </div>

            <div class="stars">
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
            </div>

            <p class="name-product">
              <a href="#">${product.name}</a>
            </p>

            <div class="price">
              <p><span>$${product.price}</span></p>
              <p class="old-price">$${product.old_price}</p>
            </div>

            <div class="icons">
              <span class="btn_add_cart">
                <i class="fa-solid fa-cart-shopping"></i>add to card
              </span>
              <span class="icon-product">
                <i class="fa-regular fa-heart"></i>
              </span>
            </div>
          </div>
        `;
      }
    });
    data.forEach(product => {
      if (product.catetory=="electronics") {
         const dis = product.old_price ? `<p class="old-price">$${product.old_price}</p>`:""
         const disc = product.old_price ? `<span class="sale-present"> % ${Math.floor(
          ((product.old_price - product.price) / product.old_price) * 100
        )}</span>`:""
       
        swiperelec.innerHTML += `
          <div class="swiper-slide product">
        ${disc}
            <div class="img-product">
              <a href="#"><img src="${product.img}"></a>
            </div>

            <div class="stars">
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
            </div>

            <p class="name-product">
              <a href="#">${product.name}</a>
            </p>

            <div class="price">
              <p><span>$${product.price}</span></p>
              <p class="old-price">${dis}</p>
            </div>

            <div class="icons">
              <span class="btn_add_cart">
                <i class="fa-solid fa-cart-shopping"></i>add to card
              </span>
              <span class="icon-product">
                <i class="fa-regular fa-heart"></i>
              </span>
            </div>
          </div>
        `;
      }
    });
    data.forEach(product => {
      if (product.catetory=="mobiles") {
         const dis = product.old_price ? `<p class="old-price">$${product.old_price}</p>`:""
         const disc = product.old_price ? `<span class="sale-present"> % ${Math.floor(
          ((product.old_price - product.price) / product.old_price) * 100
        )}</span>`:""
       
        swiperMobiles.innerHTML += `
          <div class="swiper-slide product">
        ${disc}
            <div class="img-product">
              <a href="#"><img src="${product.img}"></a>
            </div>

            <div class="stars">
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
            </div>

            <p class="name-product">
              <a href="#">${product.name}</a>
            </p>

            <div class="price">
              <p><span>$${product.price}</span></p>
              <p class="old-price">${dis}</p>
            </div>

            <div class="icons">
              <span class="btn_add_cart">
                <i class="fa-solid fa-cart-shopping"></i>add to card
              </span>
              <span class="icon-product">
                <i class="fa-regular fa-heart"></i>
              </span>
            </div>
          </div>
        `;
      }
    });
    data.forEach(product => {
      if (product.catetory=="appliances") {
         const dis = product.old_price ? `<p class="old-price">$${product.old_price}</p>`:""
         const disc = product.old_price ? `<span class="sale-present"> % ${Math.floor(
          ((product.old_price - product.price) / product.old_price) * 100
        )}</span>`:""
       
        swiperApp.innerHTML += `
          <div class="swiper-slide product">
        ${disc}
            <div class="img-product">
              <a href="#"><img src="${product.img}"></a>
            </div>

            <div class="stars">
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
            </div>

            <p class="name-product">
              <a href="#">${product.name}</a>
            </p>

            <div class="price">
              <p><span>$${product.price}</span></p>
              <p class="old-price">${dis}</p>
            </div>

            <div class="icons">
              <span class="btn_add_cart">
                <i class="fa-solid fa-cart-shopping"></i>add to card
              </span>
              <span class="icon-product">
                <i class="fa-regular fa-heart"></i>
              </span>
            </div>
          </div>
        `;
      }
    });
  })
