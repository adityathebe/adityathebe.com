// @ts-check
import React from 'react';

import { Head as SEOHead } from '../components/SEO';
import Layout from '../components/Layout';
import { Link } from 'gatsby';

const LinksPage = () => (
  <Layout>
    <div className="post-content">
      <h1 id="page-title">🔗 Links</h1>
      <ul>
        <li>
          <Link to="/districts-of-nepal">Districts of Nepal</Link>
        </li>
        <li>
          <a href="https://movies.adityathebe.com/users/adityathebe/dashboard" target="_blank" rel="noreferrer">
            Movies watch history
          </a>
        </li>
      </ul>
    </div>
  </Layout>
);

export const Head = () => <SEOHead title="Links" keywords={['aditya thebe links']} />;

export default LinksPage;
