let change=document.querySelector('.change');
        fetch('https://fakestoreapi.com/products')
        .then(res => res.json())
        .then(
            data=>{
               console.log(data)
                let i;
                for(i=0;i<20;i++){
                let adiv=document.createElement('div');
                let a=document.createElement('h3');
                let adata=document.createTextNode(data[i].title);
                a.appendChild(adata);
                adiv.appendChild(a);

                let img=document.createElement('img');
                img.src=data[i].image;
                adiv.appendChild(img);

                let b=document.createElement('h5');
                let bdata=document.createTextNode(data[i].price);
                b.appendChild(bdata);
                adiv.appendChild(b);

                change.appendChild(adiv);
                }
            }
    )

 function beautyproducts(){
 let beautyproducts=document.querySelector('.change2');
  beautyproducts.innerHTML=""; 
  fetch('https://dummyjson.com/products/category/beauty')   
   .then(res => res.json())
   .then(
    data=>{
        console.log(data)
        let i;

        for(i=0;i<5;i++){
                let adiv=document.createElement('div');
                let a=document.createElement('h3');
                let adata=document.createTextNode(data.products[i].title);
                a.appendChild(adata);
                adiv.appendChild(a);

                let img=document.createElement('img');
                img.src=data.products[i].thumbnail;
                adiv.appendChild(img);

                beautyproducts.appendChild(adiv);
        }
    }
   )
}

 function furniture(){

 let furniture=document.querySelector('.change2');
 furniture.innerHTML="";
  fetch('https://dummyjson.com/products/category/furniture')   
   .then(res => res.json())
   .then(
    products=>{
        console.log(products)
        let i;

        for(i=0;i<5;i++){
                let adiv=document.createElement('div');
                let a=document.createElement('h3');
                let adata=document.createTextNode(products.products[i].title);
                a.appendChild(adata);
                adiv.appendChild(a);

                let img=document.createElement('img');
                img.src=products.products[i].thumbnail;
                adiv.appendChild(img);

                furniture.appendChild(adiv);
        }
    }
   ) 
}

 function shoes(){   
 let shoes=document.querySelector('.change2');
    shoes.innerHTML="";
  fetch('https://dummyjson.com/products/category/mens-shoes')   
   .then(res => res.json())
   .then(
    data=>{
        console.log(data)
        let i;

        for(i=0;i<5;i++){
                let adiv=document.createElement('div');
                let a=document.createElement('h3');
                let adata=document.createTextNode(data.products[i].title);
                a.appendChild(adata);
                adiv.appendChild(a);

                let img=document.createElement('img');
                img.src=data.products[i].thumbnail;
                adiv.appendChild(img);

                shoes.appendChild(adiv);
        }
    }
   )   
}