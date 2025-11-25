function addToCart(product) {
    let price = 0;
    let heading = "";
    let message = "";

    if (product === "Product 1") {
        price = 1199;
        heading = "Original Price";
        message = `iPhone price: $${price}`;
    } else if (product === "Product 2") {
        // 10% discount ONLY on AirPods
        let original = 129;
        let discount = original * 0.10;
        let finalPrice = original - discount;

        price = finalPrice;
        heading = "10% Discount Applied!";
        message = `
            Original Price: $${original} <br>
            Discount: -$${discount.toFixed(2)} <br>
            <b>Final Price: $${finalPrice.toFixed(2)}</b>
        `;
    } else if (product === "Product 3") {
        price = 279;
        heading = "Original Price";
        message = `iPad price: $${price}`;
    }

    Swal.fire({
        title: heading,
        html: message,
        icon: "success",
        confirmButtonText: "OK"
    });
}


