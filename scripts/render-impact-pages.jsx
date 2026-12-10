import { renderToString } from 'react-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import { StaticRouter } from 'react-router-dom/server';
import App from '../src/App';

export function renderImpactPage(path) {
  const context = {};
  const markup = renderToString(
    <HelmetProvider context={context}>
      <StaticRouter location={path}><App /></StaticRouter>
    </HelmetProvider>,
  );
  const { helmet } = context;
  const head = `${helmet.title.toString()}\n${helmet.meta.toString()}\n${helmet.link.toString()}\n${helmet.script.toString()}`;
  return { head, markup };
}
