
const images = [
"https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
"https://ebhubaneswar.com/wp-content/uploads/2026/06/OUTR-Bhubaneswar.jpeg",
"https://www.outr.ac.in/public/uploads/g9_1.png"
];

const notices = [
"Welcome to MCA Department, OUTR!",
"Admissions are open for new students.",
"Check the latest examination schedule.",
"Stay updated with department activities."
];

let i=0, n=0;

function changeBackground() {
    document.getElementById('home').style.backgroundImage =
    `url('${images[i]}')`;
    i=(i+1)%images.length;
}

function changeNotice() {
    document.getElementById('notice').innerText=notices[n];
    n=(n+1)%notices.length;
}

changeBackground();
changeNotice();

setInterval(changeBackground,4000);
setInterval(changeNotice,6000);
