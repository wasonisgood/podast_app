// 每 3 小時更新節目單集
import { getStore } from '@netlify/blobs'; import { createHost } from '../../server/netlify.js'; import site from '../../server/site.js';
export default async () => { await createHost(site, { store: getStore({ name: 'site', consistency: 'strong' }) }).upkeep(); };
export const config = { schedule: '20 */3 * * *' };
