import { Nav } from './Nav';
import { Sec } from './Sec';
import { Kotak } from './Kotak';
import { SecTwo } from './SecTwo';
import { SecTheree } from './SecTheree';
import { SecKotakThree } from './SecKotakThree';
import { SecFour } from './SecFour';
import { SecFive } from './SecFive';
import { Footer } from './Footer';
import { Arrow } from './Arrow';
import { ThemeProvider } from './ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <div className="bg-slate-50 text-slate-900 dark:bg-[#0B2447] dark:text-white transition-colors duration-300 relative px-1 sm:px-[20px] pb-0">
        <Nav />
        <Sec />
        <Kotak />
        <SecTwo />
        <SecKotakThree />
        <SecTheree />
        <SecFour />
        <SecFive />
        <Arrow />
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
