import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import DashboardPage from './pages/DashboardPage';
import PagePlaceholder from './components/PagePlaceholder';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProtectedRoute from './components/ProtectedRoute';
import DestinationsPage from './pages/DestinationsPage';
import AddDestinationPage from './pages/AddDestinationPage';
function App() {
    return (
        <Routes>
          <Route path="/login" element={<LoginPage />} />
           <Route path="/register" element={<RegisterPage />} />
           <Route element={<ProtectedRoute />}></Route>               
            <Route element={<Layout />}>
                <Route index element={<DashboardPage />} />

                <Route
                     path="destinations"
                     element={<DestinationsPage />}
                />

                <Route
                    path="journal"
                    element={
                        <PagePlaceholder
                            title="Travel Journal"
                            description="Revisit your adventures and favourite travel memories."
                        />
                    }
                />

                <Route
                    path="planner"
                    element={
                        <PagePlaceholder
                            title="Trip Planner"
                            description="Organise your upcoming trips and adventures."
                        />
                    }
                />

                <Route
                    path="wishlist"
                    element={
                        <PagePlaceholder
                            title="Travel Wishlist"
                            description="Keep track of the places you dream of visiting."
                        />
                    }
                />

                <Route
                    path="favourites"
                    element={
                        <PagePlaceholder
                            title="My Favourites"
                            description="Keep your favourite destinations in one place."
                        />
                    }
                />

                <Route
                     path="destinations/add"
                     element={<AddDestinationPage />}
                />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}

export default App;