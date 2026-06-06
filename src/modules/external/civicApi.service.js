import { HttpError } from '../../utils/httpError.js';

export const fetchPublicActivities = async (politicianId, fetchImpl = fetch, baseUrl = process.env.CIVIC_API_URL || 'https://dados-publicos.exemplo/api') => {
  if (!politicianId) throw new HttpError('ID do político é obrigatório.', 400);
  const response = await fetchImpl(`${baseUrl}/politicians/${politicianId}/activities`);
  if (!response.ok) throw new HttpError('Falha ao consultar API pública.', response.status);
  const data = await response.json();
  return data.activities || [];
};
