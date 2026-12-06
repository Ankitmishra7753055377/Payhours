import { Layout } from './components/Layout';
import { ThemeProvider } from './context/ThemeContext';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { DisclaimerPage } from './pages/DisclaimerPage';
import { HomePage } from './pages/HomePage';
import { HoursToDecimalPage } from './pages/HoursToDecimalPage';
import { MileagePage } from './pages/MileagePage';
import { OvertimePayPage } from './pages/OvertimePayPage';
import { PaycheckPage } from './pages/PaycheckPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { SalaryToHourlyPage } from './pages/SalaryToHourlyPage';
import { TermsPage } from './pages/TermsPage';
import { TimeCardPage } from './pages/TimeCardPage';
import { RouterProvider, useRouter } from './router';

function AppRoutes() {
  const { pathname } = useRouter();

  const renderPage = () => {
    switch (pathname) {
      case '/':
        return <HomePage />;
      case '/time-card-calculator':
        return <TimeCardPage />;
      case '/overtime-pay-calculator':
        return <OvertimePayPage />;
      case '/salary-to-hourly-calculator':
        return <SalaryToHourlyPage />;
      case '/paycheck-calculator':
        return <PaycheckPage />;
      case '/hours-to-decimal-converter':
        return <HoursToDecimalPage />;
      case '/mileage-calculator':
        return <MileagePage />;
      case '/about':
        return <AboutPage />;
      case '/contact':
        return <ContactPage />;
      case '/privacy-policy':
        return <PrivacyPolicyPage />;
      case '/terms-and-conditions':
        return <TermsPage />;
      case '/disclaimer':
        return <DisclaimerPage />;
      default:
        return <HomePage />;
    }
  };

  return <Layout>{renderPage()}</Layout>;
}

export default function App() {
  return (
    <ThemeProvider>
      <RouterProvider>
        <AppRoutes />
      </RouterProvider>
    </ThemeProvider>
  );
}
