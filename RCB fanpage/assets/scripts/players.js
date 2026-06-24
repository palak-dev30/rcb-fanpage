
const players = [

{
    name:"Virat Kohli",
    role:"Batter",
    nation:"India",
    image:"media/virat.jpg",
    rating:98,
    runs:"8500+",
    bio:"RCB Legend and all-time leading run scorer."
},

{
    name:"Rajat Patidar",
    role:"Batter",
    nation:"India",
    image:"media/rajat.jpg",
    rating:88,
    runs:"2000+",
    bio:"Aggressive top order batter."
},

{
    name:"Phil Salt",
    role:"Wicket Keeper",
    nation:"England",
    image:"media/salt.jpg",
    rating:90,
    runs:"3000+",
    bio:"Explosive wicketkeeper batter."
},

{
    name:"Devdutt Padikkal",
    role:"Batter",
    nation:"India",
    image:"media/padikkal.jpg",
    rating:86,
    runs:"1800+",
    bio:"Elegant left-handed top-order batter and former RCB player."
},

{
    name:"Josh Hazlewood",
    role:"Bowler",
    nation:"Australia",
    image:"media/hazlewood.jpg",
    rating:92,
    runs:"-",
    bio:"World class fast bowler."
}

];


const squadContainer =
document.getElementById("squadContainer");

function displayPlayers(playerList){

    squadContainer.innerHTML="";

    playerList.forEach(player=>{

        squadContainer.innerHTML +=

        `
        <div class="player-card">

            <img src="${player.image}">

            <h3>${player.name}</h3>

            <span>${player.role}</span>

            <p>${player.nation}</p>

            <p>${player.bio}</p>

            <div class="rating">

                Rating: ${player.rating}

            </div>

        </div>
        `;

    });

}

displayPlayers(players);


const searchPlayer =
document.getElementById("searchPlayer");

searchPlayer.addEventListener("keyup",()=>{

    const value =
    searchPlayer.value.toLowerCase();

    const filteredPlayers =
    players.filter(player=>

    player.name
    .toLowerCase()
    .includes(value)

    );

    displayPlayers(filteredPlayers);

});

const roleFilter =
document.getElementById("roleFilter");

roleFilter.addEventListener("change",()=>{

    if(roleFilter.value==="all"){

        displayPlayers(players);

        return;
    }

    const filteredPlayers =
    players.filter(player=>

    player.role===roleFilter.value

    );

    displayPlayers(filteredPlayers);

});

