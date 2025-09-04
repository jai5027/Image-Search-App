const accessKey = 'C8T-SYgd-Aj87SLMVf6WV-FFCvMammQx4x4RRxaIkZw';
const srcForm = document.querySelector('form');
const srcInput = document.querySelector('.searchInput');
const imgCon = document.querySelector('.imagesContainer');
const LoadBtn = document.querySelector('.loadMorebtn');

let page = 1;

const fetchImages = async (query, pageNo) =>{
  try {
    
      if(pageNo === 1){
      imgCon.innerHTML = '';
      }

      const url = `https://api.unsplash.com/search/photos/?query=${query}&per_page=28&page=${pageNo}&client_id=${accessKey}`;
      
      const response = await fetch(url);
      const data = await response.json();

      if(data.results.length > 0){
      data.results.forEach(photo =>{
      // Creating image div
      const imageElement = document.createElement('div');
      imageElement.classList.add('imageDiv');
      imageElement.innerHTML = `<img src="${photo.urls.regular}"/>`;
      
      // Creating Overlay 
      const overlayElement = document.createElement('div');
      overlayElement.classList.add('overlay');
      
      // Creating Overlay text
      const overlayText = document.createElement('h3');
      overlayText.innerText = `${photo.alt_description}`;
      
      overlayElement.appendChild(overlayText);
      imageElement.appendChild(overlayElement);
      imgCon.appendChild(imageElement);
      
      })
      if(data.total_pages === pageNo){
        LoadBtn.style.display = 'none';
      } else{
        LoadBtn.style.display = 'block';
      }
    }else{
      imgCon.innerHTML = `<h2> No image found </h2>`;
      if(LoadBtn.style.display === "block")
      LoadBtn.style.display = "none";
    }
} 
catch (error) {
  imgCon.innerHTML = `<h2> Failed to fetch images. Please try again latter. </h2>`;
      if(LoadBtn.style.display === "block")
         LoadBtn.style.display = "none";
      }
};

srcForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const inputText = srcInput.value.trim();
      if(inputText !== ''){
        page = 1;
        fetchImages(inputText, page);
      }
      
})

// LoadMore Images
LoadBtn.addEventListener('click', ()=>{
  fetchImages(srcInput.value.trim(), ++page);
})




