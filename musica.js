function PlayAudio() {
    var audio = document.getElementById("musica1");

    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
}
