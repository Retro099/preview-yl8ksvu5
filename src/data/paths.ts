import { projects } from './projects';
export const paths = () => ['en','ja','fr'].map(lang => ({ params: { lang } }));
export const projectPaths = () => ['en','ja','fr'].flatMap(lang => projects.map(p => ({ params: { lang, slug: p.slug } })));
