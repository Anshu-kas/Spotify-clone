console.log("1,ishq.mp3");
let songindex=0;
let audioElement=new Audio('1ishq.mp3');
let masterplay = document.getElementById('masterplay');
let myprogressbar = document.getElementById('myprogressbar');
let bg=document.getElementById('bg');
let songitem = Array.from(document. getElementsByClassName('songitem'));
let song=[
    {songName: "Akhiyaan_Gulaab__Song___Shahid_Kapoor,_Kriti_Sanon___Mitraz___Teri_Baaton_Mein_Aisa_Uljha_Jiya",filePath: "1ishq.mp3",coverPath:"bg.jpg"},
    {songName: "Arijit_Singh__Tu_Hi_Hai_Aashiqui__Solo_(256k)",filePath: "2ishq.mp3",coverPath:"bg.jpg"},
    {songName: "Attitude_Ringtone_📞_BGM_New_Trending_Viral_Phone_Ringtone_🥵_Popular_Tone_🤙(256k)",filePath: "3ishq.mp3",coverPath:"bg.jpg"},
    {songName: "Baaton_Ko_Teri_Hum_Bhula_Na_Sake__Lyrics__Arijit_Singh,_Himesh_R___Abhishek,_Asin___All_Is_Well(256k)",filePath: "4ishq.mp3",coverPath:"bg.jpg"},
    {songName: "Channa_Ve_-_Full_Video___Bhoot_-_Part_One__The_Haunted_Ship___Vicky_K___Bhumi_P___Akhil___Mansheel(256k)",filePath: "5ishq.mp3",coverPath:"bg.jpg"},
    {songName: "Deewane_Hum_Nahi_Hote__Perfect_Slowed____Reverb__Bonus_(256k)",filePath: "6ishq.mp3",coverPath:"bg.jpg"},
    {songName: "Hua_Hain_Aaj_Pehli_Baar_-_Lofi__Slowed___Reverb____Armaan_Malik,_Palak_Muchhal___SR_Lofi(256k)",filePath: "7ishq.mp3",coverPath:"bg.jpg"},
    {songName: "Tere_Liye_Mera_Safar_Slow_Music___Lo-fi_music_Convert_💞🎧(256k)",filePath: "8ishq.mp3",coverPath:"bg.jpg"},
]

songitem.forEach((element,i)=>{
 element.getElementsByTagName("img")[0].src =song[i].coverPath;
// element.getElementsByClassName("songName")[0].innerText= song[i].songName;
})
//audioElement.play();

// handle Play/pause click

masterplay.addEventListener('click',()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
       audioElement.play();
        masterplay.classList.remove('fa-play-circle');
        masterplay.classList.add('fa-pause-circle');
        bg.style.opacity =1;
    }
    else{
        audioElement.pause();
        masterplay.classList.remove('fa-pause-circle');
        masterplay.classList.add('fa-play-circle');
        bg.style.opacity=0;
    }
})
//Listen to Events
audioElement.addEventListener('timeupdate',()=>{
    //console.log('timeupdate');
    // update Seekbar
    progress= parseInt((audioElement.currentTime/audioElement.duration)*100)
    console.log(progress);
    myprogressbar.value=progress;
})
myprogressbar.addEventListener('change',()=>{
audioElement.currentTime=myprogressbar.value * audioElement.duration/100;

})
const makeAllPlays =()=>{
    
    Array.from(document.getElementsByClassName('songitemplay')).forEach((element)=>{
        element.classList.remove('fa-pause-circle');
 element. classList.add('fa-play-circle');
    })
}
 Array.from(document.getElementsByClassName('songitemplay')).forEach((element)=>{
    element.addEventListener('click',(e)=>{
        makeAllPlays();
        e.target.classList.remove('fa-play-circle');
        e.target.classList.add('fa-pause-circle');
    })
})