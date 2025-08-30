 document.addEventListener('DOMContentLoaded', function() {
         
            const audioPlayer = document.getElementById('audio-player');
            const playPauseBtn = document.getElementById('play-pause');
            const prevBtn = document.getElementById('prev');
            const nextBtn = document.getElementById('next');
            const progressBar = document.querySelector('.progress');
            const progressContainer = document.querySelector('.progress-container');
            const currentTimeEl = document.getElementById('current-time');
            const totalTimeEl = document.getElementById('total-time');
            const volumeSlider = document.getElementById('volume');
            const albumArt = document.querySelector('.album-art');
            const songTitle = document.getElementById('song-title');
            const songArtist = document.getElementById('song-artist');
            const playlistItems = document.querySelectorAll('.playlist-item');
            
        
            const songs = [
                {
                    title: 'Blinding Lights',
                    artist: 'The Weeknd',
                    src: 'https://cdn.pixabay.com/download/audio/2022/01/20/audio_5be6bc6705.mp3?filename=blinding-lights-150bpm.mp3',
                    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80'
                },
                {
                    title: 'Dance Monkey',
                    artist: 'Tones and I',
                    src: 'https://cdn.pixabay.com/download/audio/2022/03/19/audio_345c531f2d.mp3?filename=electronic-rock-king-around-here-15045.mp3',
                    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80'
                },
                {
                    title: 'Shape of You',
                    artist: 'Ed Sheeran',
                    src: 'https://cdn.pixabay.com/download/audio/2021/10/25/audio_3b6d39409a.mp3?filename=summer-200155.mp3',
                    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80'
                },
                {
                    title: 'Bad Guy',
                    artist: 'Billie Eilish',
                    src: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_3b7efbdc5e.mp3?filename=action-amp-energy-229642.mp3',
                    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80'
                },
                {
                    title: 'Uptown Funk',
                    artist: 'Mark Ronson ft. Bruno Mars',
                    src: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_3b7efbdc5e.mp3?filename=action-amp-energy-229642.mp3',
                    image: 'https://images.unsplash.com/photo-1511735111819-9a3f7709049c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80'
                }
            ];
            
            let currentSongIndex = 0;
            let isPlaying = false;
            
          
            function loadSong(index) {
                const song = songs[index];
                audioPlayer.src = song.src;
                songTitle.textContent = song.title;
                songArtist.textContent = song.artist;
                albumArt.querySelector('img').src = song.image;
                
                playlistItems.forEach((item, i) => {
                    if (i === index) {
                        item.classList.add('active');
                        item.querySelector('i').className = 'fas fa-play';
                    } else {
                        item.classList.remove('active');
                        item.querySelector('i').className = '';
                    }
                });
            }
            
      
            function playSong() {
                isPlaying = true;
                audioPlayer.play();
                playPauseBtn.querySelector('i').className = 'fas fa-pause';
                albumArt.classList.add('play');
            }
            
            function pauseSong() {
                isPlaying = false;
                audioPlayer.pause();
                playPauseBtn.querySelector('i').className = 'fas fa-play';
                albumArt.classList.remove('play');
            }
            
       
            function prevSong() {
                currentSongIndex--;
                if (currentSongIndex < 0) {
                    currentSongIndex = songs.length - 1;
                }
                loadSong(currentSongIndex);
                if (isPlaying) playSong();
            }
            
          
            function nextSong() {
                currentSongIndex++;
                if (currentSongIndex > songs.length - 1) {
                    currentSongIndex = 0;
                }
                loadSong(currentSongIndex);
                if (isPlaying) playSong();
            }
            
           
            function updateProgress(e) {
                const { duration, currentTime } = e.srcElement;
                if (duration) {
                  
                    const progressPercent = (currentTime / duration) * 100;
                    progressBar.style.width = `${progressPercent}%`;
                    
                
                    const currentMinutes = Math.floor(currentTime / 60);
                    const currentSeconds = Math.floor(currentTime % 60);
                    currentTimeEl.textContent = `${currentMinutes}:${currentSeconds < 10 ? '0' : ''}${currentSeconds}`;
                    
                    const totalMinutes = Math.floor(duration / 60);
                    const totalSeconds = Math.floor(duration % 60);
                    totalTimeEl.textContent = `${totalMinutes}:${totalSeconds < 10 ? '0' : ''}${totalSeconds}`;
                } else {
                    currentTimeEl.textContent = '0:00';
                    totalTimeEl.textContent = '0:00';
                }
            }
            
            function setProgress(e) {
                const width = this.clientWidth;
                const clickX = e.offsetX;
                const duration = audioPlayer.duration;
                
                audioPlayer.currentTime = (clickX / width) * duration;
            }
            
        
            function setVolume() {
                audioPlayer.volume = volumeSlider.value;
                
             
                const volumeIcon = document.querySelector('.volume-container i');
                if (audioPlayer.volume == 0) {
                    volumeIcon.className = 'fas fa-volume-mute';
                } else if (audioPlayer.volume < 0.5) {
                    volumeIcon.className = 'fas fa-volume-down';
                } else {
                    volumeIcon.className = 'fas fa-volume-up';
                }
            }
            
           
            playPauseBtn.addEventListener('click', () => {
                isPlaying ? pauseSong() : playSong();
            });
            
            prevBtn.addEventListener('click', prevSong);
            nextBtn.addEventListener('click', nextSong);
            
            audioPlayer.addEventListener('timeupdate', updateProgress);
            audioPlayer.addEventListener('ended', nextSong);
            
            progressContainer.addEventListener('click', setProgress);
            
            volumeSlider.addEventListener('input', setVolume);
            
         
            playlistItems.forEach((item, index) => {
                item.addEventListener('click', () => {
                    currentSongIndex = index;
                    loadSong(currentSongIndex);
                    playSong();
                });
            });
            
           
            loadSong(currentSongIndex);
        });