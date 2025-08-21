# Cinema - Movie Streaming Platform

A modern, responsive movie streaming platform built with React, TypeScript, and Tailwind CSS.

## Features

- **Dark/Light Mode**: Toggle between dark and light themes
- **Responsive Design**: Works on mobile, tablet, and desktop
- **Movie Discovery**: Browse popular, top-rated, and trending movies
- **Movie Details**: View comprehensive information about movies
- **Favorites**: Save your favorite movies
- **User Authentication**: Login with email or phone number
- **Search**: Find movies by title
- **Smooth Animations**: Enhanced user experience with animations

## Technologies Used

- React 18 with TypeScript
- React Router for navigation
- Tailwind CSS for styling
- Swiper for carousels
- React Query for data fetching
- Lucide React for icons
- TMDB API for movie data

## Project Structure

```
src/
├── app/                 # Main app configuration
├── layout/              # Layout components (Header, Footer)
├── pages/               # Page components
│   ├── home/            # Home page
│   ├── movie/           # Movies page
│   ├── movie-detail/    # Movie detail page
│   ├── login/           # Login page
│   └── favorites/       # Favorites page
├── shared/              # Shared components and utilities
│   ├── api/             # API configuration
│   ├── components/      # Reusable components
│   ├── context/         # React context providers
│   └── const/           # Constants
└── theme/               # Theme configuration
```

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Deployment

This project is configured for deployment on Vercel. Simply connect your GitHub repository to Vercel and it will automatically deploy on every push to the main branch.

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```
VITE_BASE_URL=https://api.themoviedb.org/3/
VITE_IMAGE_URL=https://image.tmdb.org/t/p/original
VITE_TOKEN=your_tmdb_api_key
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## License

This project is licensed under the MIT License.
