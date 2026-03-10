let songs = [

{title:"Butta Bomma",artist:"Telugu",category:"telugu",img:"https://picsum.photos/200?1",file:"song1.mp3"},
{title:"Samajavaragamana",artist:"Telugu",category:"telugu",img:"https://picsum.photos/200?2",file:"song2.mp3"},

{title:"Kesariya",artist:"Hindi",category:"hindi",img:"https://picsum.photos/200?3",file:"song3.mp3"},
{title:"Tum Hi Ho",artist:"Hindi",category:"hindi",img:"https://picsum.photos/200?4",file:"song4.mp3"},

{title:"Arabic Kuthu",artist:"Tamil",category:"tamil",img:"https://picsum.photos/200?5",file:"song5.mp3"},
{title:"Rowdy Baby",artist:"Tamil",category:"tamil",img:"https://picsum.photos/200?6",file:"song6.mp3"},

{title:"Dynamite",artist:"Korean",category:"korean",img:"https://picsum.photos/200?7",file:"song7.mp3"},
{title:"Butter",artist:"Korean",category:"korean",img:"https://picsum.photos/200?8",file:"song8.mp3"}

]

let audio=document.getElementById("audio")
let title=document.getElementById("songTitle")
let songContainer=document.getElementById("songs")

let favorites=[]

function displaySongs(list){

songContainer.innerHTML=""

list.forEach(song=>{

songContainer.innerHTML+=`

<div class="card">

<img src="${song.img}">
<h3>${song.title}</h3>
<p>${song.artist}</p>

<button onclick="playSong('${song.file}','${song.title}')">Play</button>

<button onclick="addFavorite('${song.title}')">❤</button>

</div>

`

})

}

displaySongs(songs)

function playSong(file,name){
audio.src=file
title.innerText=name
audio.play()
}

function play(){
audio.play()
}

function pause(){
audio.pause()
}

function showCategory(cat){

if(cat==="all"){
displaySongs(songs)
return
}

let filtered=songs.filter(song=>song.category===cat)
displaySongs(filtered)

}

function searchSongs(){

let text=document.getElementById("search").value.toLowerCase()

let filtered=songs.filter(song=>song.title.toLowerCase().includes(text))

displaySongs(filtered)

}

function addFavorite(name){

favorites.push(name)
localStorage.setItem("favorites",JSON.stringify(favorites))

alert("Added to favorites")

}

function showFavorites(){

let fav=JSON.parse(localStorage.getItem("favorites")) || []

let filtered=songs.filter(song=>fav.includes(song.title))

displaySongs(filtered)

}

function showPlaylist(){

let name=prompt("Enter playlist name")
alert("Playlist '"+name+"' created!")

}

function signup(){

let email=document.getElementById("email").value
let pass=document.getElementById("password").value

localStorage.setItem("user",JSON.stringify({email,pass}))

alert("Signup successful")
window.location="login.html"

}

function login(){

let email=document.getElementById("loginEmail").value
let pass=document.getElementById("loginPassword").value

let user=JSON.parse(localStorage.getItem("user"))

if(email===user.email && pass===user.pass){
alert("Login successful")
window.location="index.html"
}else{
alert("Invalid login")
}

}