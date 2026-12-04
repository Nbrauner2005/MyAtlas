import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import DashboardPage from './pages/DashboardPage';
import PagePlaceholder from './components/PagePlaceholder';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProtectedRoute from './components/ProtectedRoute';
import DestinationsPage from './pages/DestinationsPage';
import AddDestinationPage from './pages/AddDestinationPage';
import DestinationDetailsPage from './pages/DestinationDetailsPage';
import EditDestinationPage from './pages/EditDestinationPage';
import TravelJournalPage from './pages/TravelJournalPage';
import TripPlannerPage from './pages/TripPlannerPage';
import WishlistPage from './pages/WishlistPage';
import FavouritesPage from './pages/FavouritesPage';
function App() {
    return (
        <Routes>
          <Route path="/login" element={<LoginPage />} />
           <Route path="/register" element={<RegisterPage />} />
           <Route element={<ProtectedRoute />}></Route>               
            <Route element={<Layout />}>
                <Route index element={<DashboardPage />} />

                <Route
                   path="journal"
                     element={<TravelJournalPage />}
                />
                    
               <Route
                  path="planner"
                  element={<TripPlannerPage />}
               />
               <Route
                 path="wishlist"
                 element={<WishlistPage />}
              />

                <Route
                 path="favourites"
                  element={<FavouritesPage />}
              />

                 <Route
                     path="destinations"
                     element={<DestinationsPage />}
                />

                <Route
                     path="destinations/add"
                     element={<AddDestinationPage />}
                />

                <Route
                    path="destinations/:id"
                    element={<DestinationDetailsPage />}
                />

                <Route
                    path="destinations/:id/edit"
                    element={<EditDestinationPage />}
                />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}

export default App;