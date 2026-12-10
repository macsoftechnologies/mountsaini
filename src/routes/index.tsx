import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { LoadingState } from '../components/common/LoadingState';

// Lazy-loaded pages for optimal performance and code-splitting
const HomePage = lazy(() => import('../pages/Home').then((m) => ({ default: m.HomePage })));
const AboutPage = lazy(() => import('../pages/About').then((m) => ({ default: m.AboutPage })));
const EventsPage = lazy(() => import('../pages/Events').then((m) => ({ default: m.EventsPage })));
const EventDetailPage = lazy(() => import('../pages/Events/EventDetail').then((m) => ({ default: m.EventDetailPage })));
const BlogPage = lazy(() => import('../pages/Blog').then((m) => ({ default: m.BlogPage })));
const BlogDetailPage = lazy(() => import('../pages/Blog/BlogDetail').then((m) => ({ default: m.BlogDetailPage })));
const MediaPage = lazy(() => import('../pages/Media').then((m) => ({ default: m.MediaPage })));
const ContactPage = lazy(() => import('../pages/Contact').then((m) => ({ default: m.ContactPage })));
const DonatePage = lazy(() => import('../pages/Donate').then((m) => ({ default: m.DonatePage })));
const TermsOfUsePage = lazy(() => import('../pages/Legal/TermsOfUse').then((m) => ({ default: m.TermsOfUsePage })));
const PrivacyPolicyPage = lazy(() => import('../pages/Legal/PrivacyPolicy').then((m) => ({ default: m.PrivacyPolicyPage })));
const CookiePolicyPage = lazy(() => import('../pages/Legal/CookiePolicy').then((m) => ({ default: m.CookiePolicyPage })));
const TermsAndConditionsPage = lazy(() => import('../pages/Legal/TermsAndConditions').then((m) => ({ default: m.TermsAndConditionsPage })));
const NotFoundPage = lazy(() => import('../pages/NotFound').then((m) => ({ default: m.NotFoundPage })));

export const AppRoutes: React.FC = () => {
  return (
    <Layout>
      <Suspense fallback={<LoadingState message="Loading Mount Sinai Church of God..." className="min-h-[60vh]" />}>
        <Routes>
          {/* Core Primary Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />

          {/* Events Routes & Legacy Aliases */}
          <Route path="/events" element={<EventsPage />} />
          <Route path="/event" element={<Navigate to="/events" replace />} />
          <Route path="/events/:slug" element={<EventDetailPage />} />

          {/* Blog & Teachings Routes */}
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogDetailPage />} />

          {/* Media (YouTube, Photo Gallery, Social Media) */}
          <Route path="/media" element={<MediaPage />} />
          <Route path="/gallery" element={<Navigate to="/media" replace />} />

          {/* Contact */}
          <Route path="/contact" element={<ContactPage />} />

          {/* Donate */}
          <Route path="/donate" element={<DonatePage />} />

          {/* Legal & Policies */}
          <Route path="/terms-of-use" element={<TermsOfUsePage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/cookie-policy" element={<CookiePolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditionsPage />} />

          {/* 404 Fallback */}
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </Layout>
  );
};
