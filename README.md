# Likes-

HTML 

For this assignment, I started by writing the HTML code in a main container with two columns. The first column displays a user profile section with an avatar, profile link, and username. The second column contains three user cards, each showing a username, a like counter, a Like button, and a short post message with links. For the like button I used the event “onClick” that I used to execute a “buttonClick” function to it. 

CSS

I used  Flexbox to create a  two-column layout and organize content like the reference picture. I styled the navigation bar with a black background and centered alignment to make the page title stand out. I gave the user cards and profile sections borders, padding, and consistent spacing to separate content clearly. Then I styled the buttons using colored background and box shadow to create a simple interactive appearance. 

JavaScript 

var count = 0;
function buttonClick (num) {
    var likes = document.querySelector(".myspan" + num);
    count = count + 1;
    likes.innerText = count;
    console.log(likes);
}

The buttonClick() function is triggered when we click a Like button. Using querySelector(), it selects the corresponding like counter based on the button clicked and updates the displayed number of likes by increasing the counter value. The updated count is then shown on the page
