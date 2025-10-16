const banners = [
  
];

function createBannerElements(){
  const wrapper = document.getElementById("banners");
  banners.forEach(src=>{
    const div = document.createElement("div");
    div.className = "banner";
    const img = document.createElement("img");
    img.src = src;
    img.alt = "Promotional banner";
    div.appendChild(img);
    wrapper.appendChild(div);
  });
}

let idx = 0;
function showSlide(index){
  const wrapper = document.getElementById("banners");
  const total = wrapper.children.length;
  if(total===0) return;
  if(index < 0) idx = total-1;
  else if(index >= total) idx = 0;
  else idx = index;
  wrapper.style.transform = `translateX(-${idx * 100}%)`;
}

document.addEventListener("DOMContentLoaded", ()=>{
  createBannerElements();
  showSlide(0);
  document.getElementById("prev").addEventListener("click", ()=> showSlide(idx-1));
  document.getElementById("next").addEventListener("click", ()=> showSlide(idx+1));
  setInterval(()=> showSlide(idx+1), 4500);
});