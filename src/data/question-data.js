import { ragVectorDb } from './topics/rag-vector-db';
import { aiAgents } from './topics/ai-agents';
import { computerNetworks } from './topics/cn';
import { dbms } from './topics/dbms';
import {java} from './topics/java';
import {os} from './topics/os';
import {deepLearning} from './topics/deep-learning';
import {aiSystemDesign} from './topics/ai-system-design';
import {deepLearning} from './topics/deep-learning';
import {embeddings} from './topics/embeddings';
import {fastapi} from './topics/fastapi';
import {fineTuning} from './topics/fine-tuning';
import {generativeAiLlms} from './topics/generativeAiLlms';
import {hrInterview} from './topics/hr';
import {mlFundamentals} from './topics/ml-fundamentals';
import {pythonForAiMl} from './topics/python-for-ai-ml';
import {statisticsMath} from './topics/statisticsMath';
 
export const questionData = {
  ai: [statisticsMath, pythonForAiMl, mlFundamentals, deepLearning,fineTuning, fastapi,generativeAiLlms, embeddings, ragVectorDb, aiAgents, aiSystemDesign],
  hr: [hrInterview],
  sql: [],
  core: [computerNetworks, dbms, java, os],
};