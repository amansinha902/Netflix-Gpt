import OpenAI from 'openai';
import { API_KEY } from './openApiKey';

const openai = new OpenAI({
    apiKey: API_KEY,
    dangerouslyAllowBrowser: true // Required when using in browser
});

export default openai;