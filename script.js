let totalPrice = 0;
// add to cart baskychtaryna ishtetuuchu kod //
addToCartButtons.forEach(button => {
    button.addEventListener('click', () =>{
        //tovardyn atyn jana baasyn alabyz //
        const product =button.closest('.product');
        const name = product.querySelector('p').innerText.replace('$',
        '' );
//korzinadagy tovardyn sanyn jana summasyn janylaibyz 
        totalItems++;
        totalPrice += totalPrice;

        // tovar tizmesine koshobuz//
        const li = document.createElement('li');
        li.textContent = $`{ name} - $${price}`;
        cartItemList.appendChild(li);
//jalpy summany jannylaibyz //
        cartTotal.textContent = `Items:  +  ${ totalItems }+ `
        Total: + totalPrice;
    });
});



  

