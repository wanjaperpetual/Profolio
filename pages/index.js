import Head from 'next/head';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ExperienceSection from '../components/ExperienceSection';
import EducationSection from '../components/EducationSection';
import SkillsSection from '../components/SkillsSection';
import ProjectsSection from '../components/ProjectsSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Head>
        <title>Perpetual Wanja - Junior Machine Learning Engineer</title>
        <meta name="description" content="Portfolio of Perpetual Wanja, a highly motivated Junior Machine Learning Engineer passionate about AI, full-stack development, and creating impactful technology solutions." />
        <meta name="keywords" content="Machine Learning, AI, Full-Stack Developer, Python, JavaScript, Data Analytics, Software Engineer, Nairobi, Kenya" />
        <meta name="author" content="Perpetual Wanja" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://perpetual-wanja-portfolio.vercel.app/" />
        <meta property="og:title" content="Perpetual Wanja - Junior Machine Learning Engineer" />
        <meta property="og:description" content="Portfolio showcasing AI projects, machine learning expertise, and full-stack development skills." />
        
        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:title" content="Perpetual Wanja - Junior Machine Learning Engineer" />
        <meta property="twitter:description" content="Portfolio showcasing AI projects, machine learning expertise, and full-stack development skills." />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        
        {/* Preconnect to Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
      </Head>

      <div className="min-h-screen bg-white">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <main>
          {/* Hero Section */}
          <HeroSection />

          {/* About Section */}
          <AboutSection />

          {/* Experience Section */}
          <ExperienceSection />

          {/* Education Section */}
          <EducationSection />

          {/* Skills Section */}
          <SkillsSection />

          {/* Projects Section */}
          <ProjectsSection />

          {/* Contact Section */}
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
}
