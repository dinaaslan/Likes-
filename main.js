var count = 0; 
function buttonClick (num) {
    var likes = document.querySelector(".myspan" + num);
    count = count + 1;
    likes.innerText = count;
    console.log(likes);
}

