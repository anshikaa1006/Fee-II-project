
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import { AuthProvider } from './context/AuthContext'
import Concerts from './pages/Concerts'
import ConcertDetails from './pages/ConcertDetails'
import Home from './pages/Home'
import BookingSummary from './pages/BookingSummary'
import Confirmation from './pages/Confirmation'
import Login from './pages/Login'
import Payment from './pages/Payment'
import MyTickets from './pages/MyTickets'
import RoutePlaceholder from './pages/RoutePlaceholder'
import SeatSelection from './pages/SeatSelection'
import Movies from './pages/Movies'
import MovieDetails from './pages/MovieDetails'
import MovieSeatSelection from './pages/MovieSeatSelection'
import MovieBookingSummary from './pages/MovieBookingSummary'
import Comedy from './pages/Comedy'
import ComedyBookingSummary from './pages/ComedyBookingSummary'
import ComedyDetails from './pages/ComedyDetails'
import ComedySeatSelection from './pages/ComedySeatSelection'
import Discover from './pages/Discover'
import NotFound from './pages/NotFound'
import './App.css'
import './movies.css'
import './comedy.css'
import './discover.css'
import Profile from './pages/Profile'
import Register from './pages/Register'
import { ToastProvider } from './context/ToastContext'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
  <ToastProvider>
        <div className="app-shell">
          <Navbar />
          <main className="app-main">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/movies" element={<Movies />} />
              <Route path="/movie/:id" element={<MovieDetails />} />
              <Route path="/movie-seats/:id" element={<MovieSeatSelection />} />
              <Route path="/movie-booking-summary" element={<MovieBookingSummary />} />

              <Route path="/concerts" element={<Concerts />} />
              <Route path="/concerts/:id" element={<ConcertDetails />} />

              <Route path="/sports" element={<RoutePlaceholder title="Sports" />} />

              <Route path="/comedy" element={<Comedy />} />
              <Route path="/comedy/:id" element={<ComedyDetails />} />
              <Route path="/comedy-seats/:id" element={<ComedySeatSelection />} />
              <Route path="/comedy-booking-summary" element={<ComedyBookingSummary />} />

              <Route path="/discover" element={<Discover />} />

              <Route path="/seats/:id" element={<SeatSelection />} />
              <Route path="/booking-summary" element={<BookingSummary />} />
              <Route path="/payment" element={<Payment />} />
              <Route path="/confirmation" element={<Confirmation />} />
              <Route path="/my-tickets" element={<MyTickets />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/profile" element={<Profile />} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
       </ToastProvider>
</AuthProvider>
    </BrowserRouter>
  )
}

export default App
