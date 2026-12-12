import { lazy } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import RouteErrorBoundary from './components/RouteErrorBoundary'
import RouteSuspense from './components/RouteSuspense'
import { AuthProvider } from './context/AuthContext'
import Home from './pages/Home'
import RoutePlaceholder from './pages/RoutePlaceholder'
import './App.css'
import './movies.css'
import './comedy.css'

const Concerts = lazy(() => import('./pages/Concerts'))
const ConcertDetails = lazy(() => import('./pages/ConcertDetails'))
const BookingSummary = lazy(() => import('./pages/BookingSummary'))
const Confirmation = lazy(() => import('./pages/Confirmation'))
const Login = lazy(() => import('./pages/Login'))
const Payment = lazy(() => import('./pages/Payment'))
const MyTickets = lazy(() => import('./pages/MyTickets'))
const SeatSelection = lazy(() => import('./pages/SeatSelection'))
const Movies = lazy(() => import('./pages/Movies'))
const MovieDetails = lazy(() => import('./pages/MovieDetails'))
const MovieSeatSelection = lazy(() => import('./pages/MovieSeatSelection'))
const MovieBookingSummary = lazy(() => import('./pages/MovieBookingSummary'))
const Comedy = lazy(() => import('./pages/Comedy'))
const ComedyBookingSummary = lazy(() => import('./pages/ComedyBookingSummary'))
const ComedyDetails = lazy(() => import('./pages/ComedyDetails'))
const ComedySeatSelection = lazy(() => import('./pages/ComedySeatSelection'))
const NotFound = lazy(() => import('./pages/NotFound'))

function AppRoutes() {
  const { pathname } = useLocation()

  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        <RouteErrorBoundary key={pathname}>
          <RouteSuspense>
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

              <Route path="/seats/:id" element={<SeatSelection />} />
              <Route path="/booking-summary" element={<BookingSummary />} />
              <Route path="/payment" element={<Payment />} />
              <Route path="/confirmation" element={<Confirmation />} />
              <Route path="/my-tickets" element={<MyTickets />} />
              <Route path="/login" element={<Login />} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </RouteSuspense>
        </RouteErrorBoundary>
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
