import { Video } from '../types';

const OMDB_API_KEY = 'b9bd48a6'; // Public demo key, commonly used for examples
const BASE_URL = 'https://www.omdbapi.com/';

// Curated list of IMDb IDs for high-quality content
const IMDB_IDS = [
  // Movies
  'tt1375666', // Inception
  'tt0816692', // Interstellar
  'tt0468569', // The Dark Knight
  'tt15398776', // Oppenheimer
  'tt1745960', // Top Gun: Maverick
  'tt3783958', // La La Land
  'tt1630029', // Avatar: The Way of Water
  'tt10872600', // Spider-Man: No Way Home
  'tt1877830', // The Batman
  'tt0111161', // Shawshank Redemption

  // Series
  'tt4574334', // Stranger Things
  'tt0903747', // Breaking Bad
  'tt4786824', // The Crown
  'tt8111088', // The Mandalorian
  'tt3581920', // The Last of Us
  'tt0944947', // Game of Thrones
  'tt1190634', // The Boys
  'tt1839578', // Person of Interest
  'tt1839578', // Person of Interest
];

// IDs for "Trending Now" section
const TRENDING_IMDB_IDS = [
  'tt11198330', // House of the Dragon
  'tt13159924', // Gen V
  'tt13622776', // Ahsoka
  'tt6486762',  // The Continental
  'tt9140554',  // Loki
  'tt12637874', // Fallout
];

// Placeholder video URLs (Google Cloud Storage samples)
const SAMPLE_VIDEOS = [
  'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
  'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
  'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
  'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
];

const getRandomVideoUrl = () => SAMPLE_VIDEOS[Math.floor(Math.random() * SAMPLE_VIDEOS.length)];

// Static Fallback Data
export const STATIC_VIDEOS: Video[] = [
  {
    id: 'm1',
    title: 'Inception',
    description: 'Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets is offered a chance to regain his old life as payment for a task considered to be impossible: "inception", the implantation of another person\'s idea into a target\'s subconscious.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=1920&auto=format&fit=crop',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    type: 'movie',
    duration: '2h 28m',
    rating: 'PG-13',
    year: 2010,
    genres: ['Sci-Fi', 'Action'],
    trending: false,
  },
  {
    id: 'm2',
    title: 'Interstellar',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival. A visual masterpiece exploring love, time, and gravity.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1920&auto=format&fit=crop',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    type: 'movie',
    duration: '2h 49m',
    rating: 'PG-13',
    year: 2014,
    genres: ['Sci-Fi', 'Drama'],
    trending: false,
  },
  {
    id: 's1',
    title: 'Stranger Things',
    description: 'When a young boy disappears, his mother, a police chief and his friends must confront terrifying supernatural forces in order to get him back.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1605806616949-1e87b487bc2a?q=80&w=1920&auto=format&fit=crop',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    type: 'series',
    duration: '4 Seasons',
    rating: 'TV-14',
    year: 2016,
    genres: ['Sci-Fi', 'Horror'],
    trending: false,
  }
];

export const SHORTS_DATA: Video[] = [
  {
    id: 'sh1',
    title: 'Parkour POV',
    description: 'Rooftop jumps in Paris.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=800&auto=format&fit=crop',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    type: 'short',
    duration: '15s',
    rating: 'G',
    year: 2024,
    genres: ['Sports', 'Action'],
  },
  {
    id: 'sh2',
    title: 'Satisfying Art',
    description: 'Wait for the final reveal.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=800&auto=format&fit=crop',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    type: 'short',
    duration: '10s',
    rating: 'G',
    year: 2024,
    genres: ['Art', 'Lifestyle'],
  },
  {
    id: 'sh3',
    title: 'Chef\'s Knife Skills',
    description: 'How to chop like a pro.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1590779033100-9f60a05a013d?q=80&w=800&auto=format&fit=crop',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    type: 'short',
    duration: '45s',
    rating: 'G',
    year: 2024,
    genres: ['Food', 'Education'],
  },
  {
    id: 'sh4',
    title: 'Swiss Alps',
    description: 'Breathtaking views from 3000m.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?q=80&w=800&auto=format&fit=crop',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    type: 'short',
    duration: '20s',
    rating: 'G',
    year: 2024,
    genres: ['Nature', 'Travel'],
  },
  {
    id: 'sh5',
    title: 'Drift King',
    description: 'Slow motion drift shot.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800&auto=format&fit=crop',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    type: 'short',
    duration: '30s',
    rating: 'G',
    year: 2024,
    genres: ['Cars', 'Action'],
  },
];

export const TRENDING_VIDEOS: Video[] = [
  {
    id: 't1',
    title: 'The Continental',
    description: 'The background story of how Winston Scott came to his position as proprietor of the New York branch of "The Continental" chain of hotels.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1616530940355-351fabd9524b?q=80&w=1920&auto=format&fit=crop',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    type: 'series',
    duration: '1 Season',
    rating: 'TV-MA',
    year: 2023,
    genres: ['Action', 'Crime'],
    trending: true,
  },
  {
    id: 't2',
    title: 'Gen V',
    description: 'From the world of "The Boys" comes "Gen V", which explores the training of the first generation of superheroes to know about Compound V.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=1920&auto=format&fit=crop',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    type: 'series',
    duration: '1 Season',
    rating: 'TV-MA',
    year: 2023,
    genres: ['Action', 'Sci-Fi'],
    trending: true,
  },
  {
    id: 't3',
    title: 'Ahsoka',
    description: 'After the fall of the Galactic Empire, former Jedi Knight Ahsoka Tano investigates an emerging threat to a vulnerable galaxy.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1608346128025-1c771799516c?q=80&w=1920&auto=format&fit=crop',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    type: 'series',
    duration: '1 Season',
    rating: 'TV-14',
    year: 2023,
    genres: ['Action', 'Adventure'],
    trending: true,
  },
  {
    id: 't4',
    title: 'Loki',
    description: 'The mercurial villain Loki resumes his role as the God of Mischief in a new series that takes place after the events of "Avengers: Endgame".',
    thumbnailUrl: 'https://images.unsplash.com/photo-1601288496920-b6154fe3626a?q=80&w=1920&auto=format&fit=crop',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    type: 'series',
    duration: '2 Seasons',
    rating: 'TV-14',
    year: 2023,
    genres: ['Sci-Fi', 'Fantasy'],
    trending: true,
  }
];

export const fetchVideos = async (): Promise<Video[]> => {
  try {
    // Combine unique IDs from both lists
    const allIds = Array.from(new Set([...IMDB_IDS, ...TRENDING_IMDB_IDS]));

    const promises = allIds.map(async (id) => {
      const response = await fetch(`${BASE_URL}?i=${id}&plot=full&apikey=${OMDB_API_KEY}`);
      const data = await response.json();

      if (data.Response === 'True') {
        const type: 'movie' | 'series' = data.Type === 'series' ? 'series' : 'movie';
        const isTrending = TRENDING_IMDB_IDS.includes(data.imdbID);

        // Transform OMDb data to our App's Video format
        return {
          id: data.imdbID,
          title: data.Title,
          description: data.Plot,
          thumbnailUrl: data.Poster !== 'N/A' ? data.Poster : 'https://via.placeholder.com/1920x1080?text=No+Image',
          videoUrl: getRandomVideoUrl(),
          type: type,
          duration: data.Runtime !== 'N/A' ? data.Runtime : (type === 'series' ? 'N/A' : '1h 30m'), // OMDb returns runtime for movies
          rating: data.Rated,
          year: parseInt(data.Year) || 2023,
          genres: data.Genre.split(', ').slice(0, 3), // Take first 3 genres
          trending: isTrending,
        } as Video;
      }
      return null;
    });

    const results = await Promise.all(promises);
    const validVideos = results.filter((v): v is Video => v !== null);

    // If API limit reached or errors, return static data mixed with shorts
    if (validVideos.length === 0) {
      console.warn('OMDb API returned no data (likely invalid key or rate limit). Using static fallback.');
      return [...STATIC_VIDEOS, ...TRENDING_VIDEOS, ...SHORTS_DATA];
    }

    return [...validVideos, ...SHORTS_DATA];
  } catch (error) {
    console.error('Failed to fetch from OMDb API:', error);
    return [...STATIC_VIDEOS, ...TRENDING_VIDEOS, ...SHORTS_DATA];
  }
};