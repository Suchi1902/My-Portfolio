const products = [
  {name:"Laptop", category:"tech", price:50000},
  {name:"Smartphone", category:"tech", price:20000},
  {name:"T-Shirt", category:"fashion", price:500},
  {name:"Shoes", category:"fashion", price:1200},
  {name:"Headphones", category:"tech", price:1500},
];

const productList = document.getElementById('productList');

function displayProducts(list){
  productList.innerHTML = '';
  list.forEach(prod=>{
    const div = document.createElement('div');
    div.className='product';
    div.innerHTML = `<h3>${prod.name}</h3>
                     <p class="price">₹${prod.price}</p>
                     <p>Category: ${prod.category}</p>`;
    productList.appendChild(div);
  });
}

function filterProducts(){
  const cat = document.getElementById('categoryFilter').value;
  const filtered = cat==='all'?products:products.filter(p=>p.category===cat);
  displayProducts(filtered);
}

function sortProducts(){
  const sortVal = document.getElementById('sortProducts').value;
  let sorted = [...products];
  if(sortVal==='priceLow') sorted.sort((a,b)=>a.price-b.price);
  else if(sortVal==='priceHigh') sorted.sort((a,b)=>b.price-a.price);
  filterProducts(); // Apply filter first
  if(sortVal!=='default'){
    sorted.forEach((prod,i)=>{
      productList.children[i].querySelector('.price').textContent = `₹${sorted[i].price}`;
    });
  }
}

window.onload = () => displayProducts(products);
