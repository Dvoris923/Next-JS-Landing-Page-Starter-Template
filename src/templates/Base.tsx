import { Header } from '@/navigation/Header';

import { Meta } from '../layout/Meta';
import { AppConfig } from '../utils/AppConfig';
import { BookingForm } from './BookingForm';
import { Footer } from './Footer';

const Base = () => (
  <div className="text-gray-600 antialiased">
    <Meta title={AppConfig.title} description={AppConfig.description} />
    <Header />
    <main lang="uk">
      <BookingForm />
    </main>
    <Footer />
  </div>
);

export { Base };
