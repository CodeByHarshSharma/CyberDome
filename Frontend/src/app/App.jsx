import './index.css';
import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router';
import { store } from './app.store.js';
import { routes } from './app.routes.jsx';
import AuthBootstrap from '../features/auth/components/AuthBootstrap.jsx'

function App() {
    return (
        <Provider store={store}>
            <AuthBootstrap >
                <RouterProvider router={routes} />
            </AuthBootstrap>
        </Provider>
    )
}

export default App;