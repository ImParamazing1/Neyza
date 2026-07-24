import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './src/App.tsx';

console.log(ReactDOMServer.renderToString(
  <StaticRouter location="/services/website-development">
    <App />
  </StaticRouter>
));
