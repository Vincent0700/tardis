import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { BarLoader } from './components/others/BarLoader';
import LatticeImage from './assets/images/lattice.png';
import PageHome from './pages/home';
import PageBlog from './pages/blog';
import PageToolbox from './pages/toolbox';
import PagePhotos from './pages/photos';
import PageDatasets from './pages/datasets';


const PageLogin = lazy(() => import('./pages/login'));

export default () => {
  return (
    <div className="fixed inset-0 bg-black text-white antialiased">
      <div 
        className="absolute inset-0 size-full opacity-50 -z-1 grayscale-50"
        style={{ backgroundImage: `url(${LatticeImage})` }}
      />
      <div className="size-full relative">
        <Suspense fallback={<BarLoader />}>
          <Routes>
            <Route path="/" Component={PageHome}>
              <Route index element={<Navigate to="/blog" />} />
              <Route path="/blog" Component={PageBlog} />
              <Route path="/toolbox" Component={PageToolbox} />
              <Route path="/photos" Component={PagePhotos} />
              <Route path="/datasets" Component={PageDatasets} />
            </Route>
            <Route path="/login" Component={PageLogin} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Suspense>
      </div>
    </div>
  );
}
