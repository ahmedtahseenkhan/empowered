import React from 'react';
import { PageLayout } from '../layouts/PageLayout';
import HeroSection from '../components/home/HeroSection';
import VirtualOffice from '../components/home/VirtualOffice';
import HomeFaq from '../components/home/HomeFaq';

const HomePage: React.FC = () => {
    return (
        <PageLayout>
            <HeroSection />
            <VirtualOffice />
            <HomeFaq />
        </PageLayout>
    );
};

export default HomePage;
