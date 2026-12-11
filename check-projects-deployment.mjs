import { projectQuery, projectErrorCode } from './elsa-portfolio/worker/index.js';

export async function checkProjectsDeployment(env = process.env, query = projectQuery) {
  if (env.VERCEL !== '1') return;
  try {
    const projects = await query(env.DATABASE_URL);
    console.log(`Verified deployed database access: ${projects.length} published AI project(s).`);
  } catch (error) {
    throw new Error(`AI projects deployment check failed (${projectErrorCode(error)}). Set DATABASE_URL in this Vercel project's ${env.VERCEL_ENV === 'production' ? 'Production' : 'deployment'} environment to the same Neon database as the AI portfolio, with SELECT access to public.portfolio_published_projects, then redeploy.`);
  }
}
