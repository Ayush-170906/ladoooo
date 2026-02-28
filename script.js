const music=document.getElementById("music");
const musicBtn=document.getElementById("musicBtn");

const title=document.getElementById("title");
const text=document.getElementById("text");
const image=document.getElementById("image");

let step=0;
let playing=false;

musicBtn.onclick=()=>{

if(playing){
music.pause();
musicBtn.innerHTML="🔇";
}
else{
music.play();
musicBtn.innerHTML="🔊";
}

playing=!playing;

};

document.body.onclick=()=>{

step++;

switch(step){

case 1:

title.innerHTML="Our Story ✨📖";

text.innerHTML=
"The day you entered my life 🌸<br><br>"+
"everything quietly changed 💫<br><br>"+
"What was ordinary became special 💕<br>"+
"What was silence became comfort 🤍<br><br>"+
"And without realizing it...<br>"+
"you became my home 🏡❤️";

break;

case 2:

title.innerHTML="This Moment 📸💞";

text.innerHTML=
"This moment... 🥺<br><br>"+

"is not just a picture 📷<br>"+
"it is a piece of my heart frozen in time ❤️<br><br>"+

"Every smile of yours 😊<br>"+
"Every second beside you ⏳<br>"+
"Every memory we created together 💫<br><br>"+

"became something I never want to lose 💗<br><br>"+

"In this moment,<br>"+
"I didn’t just see you...<br>"+
"I saw my peace 🤍<br>"+
"I saw my forever 💍<br><br>"+

"— Your Shonuli 🫶";

image.src="images/moment1.jpg";
image.classList.remove("hidden");

break;

case 3:

title.innerHTML="You became my peace 🌙🤍";

text.innerHTML=
"Somewhere between our conversations 💬<br>"+
"and our silences 🤫<br><br>"+

"you became my comfort 🫶<br>"+
"my safe place 🏡<br>"+
"my calm in every storm 🌧️<br><br>"+

"With you,<br>"+
"I never had to pretend ✨<br>"+
"I never had to hide 💗<br><br>"+

"Because your love...<br>"+
"felt like home ❤️<br><br>"+

"You didn’t just enter my life,<br>"+
"you became part of my soul 💫";

image.src="images/moment2.jpg";

break;

case 4:

title.innerHTML="Ladoooo ❤️";

text.innerHTML=
"Today is our anniversary 🎉<br><br>"+

"And there is something<br>"+
"my heart has always known 💓<br><br>"+

"Out of all the people in this world 🌍<br>"+
"my heart chose you 💗<br><br>"+

"And even today,<br>"+
"I still choose you 🤍<br>"+
"I will keep choosing you<br>"+
"again and again ♾️<br><br>"+

"No matter where life takes us 🛤️<br>"+
"my heart will always find its way back to you ❤️<br><br>"+

"Forever yours,<br>"+
"Your Shonuli 🫶";

image.src="images/moment3.jpg";

break;

case 5:

title.innerHTML="Happy Anniversary Ladoooo 🎂❤️";

text.innerHTML=
"This was never just a website...<br><br>"+

"It was my heart speaking to you 💗<br><br>"+

"Thank you for loving me 🤍<br>"+
"Thank you for staying 🫶<br>"+
"Thank you for being mine ❤️<br><br>"+

"You are my today 🌸<br>"+
"You are my tomorrow 🌙<br>"+
"You are my forever ♾️<br><br>"+

"Happy Anniversary, Shruti 💞<br><br>"+

"Forever yours,<br>"+
"Shonuli ❤️";

image.classList.add("hidden");

break;

}

};