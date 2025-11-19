// src/App.jsx
import BookCard from './components/BookCard';
import './App.css'; 

// --- BOOK DATA ---
const bookData = [
  {
    id: 1,
    title: "The Silent Patient",
    author: "Alex Michaelides",
    genre: "Mystery",
    year: 2019,
    description: "A shocking psychological thriller about a psychotherapist and his famous painter client who has not spoken a word since the murder of her husband."
  },
  {
    id: 2,
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    genre: "Non-Fiction",
    year: 2014,
    description: "This book examines the entire history of humankind, from the evolution of archaic human species in the Stone Age to the twenty-first century."
  },
  {
    id: 3,
    title: "The Name of the Wind",
    author: "Patrick Rothfuss",
    genre: "Fantasy",
    year: 2007,
    description: "The autobiography of the legendary musician, Kvothe, from his life in a traveling troupe to his mysterious rise to become an infamous hero."
  },
  {
    id: 4,
    title: "1984",
    author: "George Orwell",
    genre: "Fiction",
    year: 1949,
    description: "A dystopian social science fiction novel that explores the dangers of totalitarianism, surveillance, and repression."
  },
  {
    id: 5,
    title: "Educated",
    author: "Tara Westover",
    genre: "Non-Fiction",
    year: 2018,
    description: "A memoir about a young woman who, kept out of school by her survivalist parents, overcomes her past to earn a PhD from Cambridge University."
  },
  {
    id: 6,
    title: "Cosmos",
    author: "Carl Sagan",
    genre: "Science",
    year: 1980,
    description: "A celebrated book based on the popular television series, exploring the vastness of the universe and our place within it."
  }
];

// --- BOOKS SUMMARY CALCULATIONS ---
const totalBooks = bookData.length;

// A simple way to find the most common genre for this requirement
const genreCounts = bookData.reduce((acc, book) => {
  acc[book.genre] = (acc[book.genre] || 0) + 1;
  return acc;
}, {});

let maxCount = 0;
let mostCommonGenre = '';

for (const genre in genreCounts) {
    if (genreCounts[genre] > maxCount) {
        maxCount = genreCounts[genre];
        mostCommonGenre = genre;
    } else if (genreCounts[genre] === maxCount && maxCount > 0) {
        // Handle a tie, if required (simple concatenation here)
        mostCommonGenre += ` / ${genre}`;
    }
}
// For the example data: Non-Fiction (2) is tied with others at maxCount=2

function App() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="app-container">
      
      {/* 📖 Header Section */}
      <header className="app-header">
        <h1>My Book Collection</h1>
        <p className="subtitle">Books That Changed My Perspective</p>
      </header>

      <main>
        {/* 📚 Books List Section */}
        <section className="books-list-section">
          <h2>Library Showcase</h2>
          <div className="books-grid">
            {bookData.map((book) => (
              // **Important: Using a unique key prop derived from book.id**
              <BookCard 
                key={book.id} 
                title={book.title}
                author={book.author}
                genre={book.genre}
                year={book.year}
                description={book.description}
              />
            ))}
          </div>
        </section>

        <hr className="divider" />

        {/* 📊 Books Summary Section */}
        <section className="books-summary-section">
          <h2>Collection Summary</h2>
          <ul>
            <li>Total Books in Collection: **{totalBooks}**</li>
            <li>Most Common Genre: **{mostCommonGenre}**</li>
          </ul>
        </section>
      </main>

      <hr className="divider" />

      {/* 🦶 Footer Section */}
      <footer className="app-footer">
        <p>Created by **[Your Name Here]**</p>
        <p>Contact: **[your-email@example.com]**</p>
        <p>&copy; {currentYear} Book Lover</p>
      </footer>
    </div>
  );
}

export default App;