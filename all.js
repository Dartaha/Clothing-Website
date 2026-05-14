const slider = document.querySelector('.img_cont');
const prevButton = document.querySelector('.prev');
const nextButton = document.querySelector('.next');

prevButton.addEventListener('click', () => {
    slider.style.transform = 'translateX(${-i *100}%)';
});
nextButton.addEventListener('click', () => {
    slider.style.transform = 'translateX(${-i *100}%)';
});
async function runLoop() {
    for (let i = 0; i <= 3; i++) {
        
        slides.style.transform = `translateX(${-i *100}%)`;
        await delay(2000); // Wait 1 second before next iteration
        if(i==3){
            i=0;
        }
    }
}

runLoop();