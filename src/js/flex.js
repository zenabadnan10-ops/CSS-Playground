const rowBtn = document.getElementById("flex-row-btn");
const columnBtn = document.getElementById("flex-column-btn");

const playlist = document.getElementById("playlist");
const songs = document.querySelectorAll(".song");
const songContainers = document.querySelectorAll(".song-container");

const displays = [
    document.querySelectorAll(".heart"),
    document.querySelectorAll(".duration-line"),
    document.querySelectorAll(".duration"),
    document.querySelectorAll(".circle"),
    document.querySelectorAll(".time-stamp"),
    document.querySelectorAll(".prev"),
    document.querySelectorAll(".next"),
    document.querySelectorAll(".play")
];

const changeFlex = (currDirection, direction) => {

    if(playlist.style["flex-direction"] === direction){ 
        return;
    }

    playlist.style["flex-direction"] = direction;

    if(direction === "column"){
        
        songs.forEach((song) => {
            song.style["flex-direction"] = currDirection;
        });
        
        songContainers.forEach((container) => {
            container.style["height"] = "100px";
        });

        for(const part of displays){
            part.forEach((element) => {
                element.style.display = "none";
            })
        }
    } else {

        songs.forEach((song) => {
            song.style["flex-direction"] = "column";
        });

        songContainers.forEach((container) => {
            container.style["height"] = "160px";
        });

        for(const part of displays){
            part.forEach((element) => {
                element.style.display = "";
            })
        }
    }

};

rowBtn.addEventListener("click", () => {
    changeFlex("column", "row");
})

columnBtn.addEventListener("click", () => {
    changeFlex("row", "column");
})