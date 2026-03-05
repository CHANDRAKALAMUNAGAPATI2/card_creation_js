const products = [
  {
    image:'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQG9MUn9u_77ZRHzOzOYrjEKMiEomZ-pZeJxWRcwxHViz3nBgLIKP42wFJP62PxIFOXfQ8gwr4eb9pSf7EPys7J_Wz69vYsLZVK5az_qDLCwTBxC_vzMlg9026uEDgVr5zMwKN5NKTeVrk&usqp=CAc',
    title: "Portable Power Bank",
    description: "10000mAh fast-charging power bank with dual USB output.",
    price: 899
  },
  {
    image:"https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQpU-Fj5LipkGjoc0RJm98xKzbIAuIT1OOIbY5wsanWKDWZ9YCRdDd0rTPp2mQoRbI0TJCfrRlhKrXyzuhrRH5W4zpS1xOifyNxINehCJb6kBDVHsnJmupMpdI",
    title: "Smartphone Stand",
    description: "Adjustable aluminum stand for mobile phones and tablets.",
    price: 399
  },
  {
    image:"https://m.media-amazon.com/images/I/411NrEZ4IHL.jpg",
    
    title: "LED Desk Lamp",
    description: "Touch control desk lamp with brightness adjustment.",
    price: 799
  },
  {
    image:"https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQmp6TAjU19s1D6ziHAmqubMjpPu2nFs01xJ1kXnAd8f6smJuGUkQMod-cPI5qC0rDe-3__R0qdeE32iptRI60_DKoBBsHsAw3_ajpoNhINY0mPz5jcNS-UOg",
    
    title: "External Hard Drive",
    description: "1TB USB 3.0 external hard drive for data backup.",
    price: 4299
  },
  {
    image:"https://dellstatic.luroconnect.com/media/catalog/product/cache/74ae05ef3745aec30d7f5a287debd7f5/e/a/earbuds-dell-eb525-gallery-1_520-bbng.png",
    title: "Wireless Earbuds",
    description: "Compact true wireless earbuds with charging case.",
    price: 1799
  },
  {
    image:"https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRZe7gtlyZxij-IMcfLT7NofWIO5l8m4QPkipTnej6DfIke-EEdgOKF1CXnpgMK2gmGa3-T85ix3CoD9qlrSIBlsRyCxa0mle8ZDfnzZyi4XJc5FTTL8jp8PQ",
    title: "Wireless Mouse",
    description: "Ergonomic wireless mouse with adjustable DPI and long battery life.",
    price: 599
  },
  {
    image:"https://dellstatic.luroconnect.com/media/catalog/product/cache/74ae05ef3745aec30d7f5a287debd7f5/e/a/earbuds-dell-eb525-gallery-1_520-bbng.png",
    title: "Bluetooth Headphones",
    description: "Noise-cancelling over-ear headphones with deep bass sound.",
    price: 2499
  },
  {
    image:"https://m.media-amazon.com/images/I/415SOp63ZDL._SY300_SX300_QL70_FMwebp_.jpg",
    title: "Smart Watch",
    description: "Fitness tracking smartwatch with heart rate monitor.",
    price: 3499
  },
  {
    image:'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRNtsjtExcM-abEQo9QkwyDIjXrv1P3ZFrvSUPYLrrpwJr-STGhqRx4seKeR0WYrTo6Hj1f3yXLAhSmg9_j1VlJ8FI7lWwiTxmzRw5eTLpubgXTue2oPr3_4fs',
    title: "Laptop Backpack",
    description: "Water-resistant backpack with USB charging port.",
    price: 1299
  },
  {
    image:"https://dellstatic.luroconnect.com/media/catalog/product/cache/74ae05ef3745aec30d7f5a287debd7f5/k/e/keyboard-aw420k-xkb-05-bk-gallery-01_1_11zon_1.jpg",
    title: "Gaming Keyboard",
    description: "Mechanical keyboard with RGB lighting and anti-ghosting keys.",
    price: 2199
  }
  
];

let pp=document.getElementById('p')
products.forEach((item)=>{
    pp.innerHTML+=`<div class="child">
            <img src='${item.image}' style='width:70%;height:130px'>
            <h1>${item.title}</h1>
            <p>${item.description}</p>
            <mark>₹${item.price}</mark>
            <button id='add'>Add to cart</button>
        </div>`
})

let add=document.getElementById('add')
add.addEventListener('click',()=>{
  alert('product added to cart')
})
