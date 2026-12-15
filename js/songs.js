
  const audioPlayer = document.getElementById("audioPlayer");
  const playBtn = document.getElementById("playBtn");
  const previousBtn = document.getElementById("previousBtn");
  const nextBtn = document.getElementById("nextBtn");
  const currentSong = document.getElementById("currentSong");
  const songList = document.getElementById("songList");

  let currentIndex = 0;

  
  const songs = [
    { title: "insta- KLICKAUD", path: "/insta_KLICKAUD.mp3" },
    { title: "SUPXR - In my Head", path: "/SUPXR_-_IN_MY_HEAD_(mp3.pm).mp3" },
  ];

  function buildSongList() {
    songList.innerHTML = "";
    songs.forEach((song, index) => {
      const songElement = document.createElement("div");
      songElement.className = "song";

      const numberSpan = document.createElement("span");
      numberSpan.className = "song-number";
      numberSpan.textContent = `${index + 1}. `;

      songElement.appendChild(numberSpan);
      // no xss here
      songElement.appendChild(document.createTextNode(song.title));

      songElement.addEventListener("click", () => {
        loadSong(index, true);
      });

      songList.appendChild(songElement);
    });
  }

  function updateSongList() {
    const songElements = document.querySelectorAll(".song");
    songElements.forEach((element, index) => {
      element.classList.toggle("active", index === currentIndex);
    });
  }

  function loadSong(index, autoplay = false) {
    if (songs.length === 0) return;

    currentIndex = (index + songs.length) % songs.length;
    const song = songs[currentIndex];

    audioPlayer.src = song.path;
    currentSong.textContent = song.title;
    updateSongList();

    if (autoplay) {
      audioPlayer.play().catch((error) => {
        console.error("Playback failed:", error);
        playBtn.textContent = "▶";
      });
    } else {
      playBtn.textContent = "▶";
    }
  }

  playBtn.addEventListener("click", () => {
    // Check getAttribute("src") because audioPlayer.src defaults to the page URL when empty
    if (!audioPlayer.getAttribute("src")) {
      loadSong(currentIndex, true);
      return;
    }

    if (audioPlayer.paused) {
      audioPlayer.play().catch((error) => console.error("Playback failed:", error));
    } else {
      audioPlayer.pause();
    }
  });

  previousBtn.addEventListener("click", () => {
    loadSong(currentIndex - 1, true);
  });

  nextBtn.addEventListener("click", () => {
    loadSong(currentIndex + 1, true);
  });

  audioPlayer.addEventListener("ended", () => {
    loadSong(currentIndex + 1, true);
  });

  // 
  audioPlayer.addEventListener("play", () => {
    playBtn.textContent = "⏸";
  });

  audioPlayer.addEventListener("pause", () => {
    playBtn.textContent = "▶";
  });

  //  player
  buildSongList();
  if (songs.length > 0) {
    loadSong(0);
  }

