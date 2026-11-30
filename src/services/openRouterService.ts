import {ChatOpenAI} from '@langchain/openai'
import { type ModelConfig, config } from '../config.ts';
import {z} from 'zod/v3';
import { createAgent, HumanMessage, providerStrategy, SystemMessage } from 'langchain';

export class OpenRouterService {
    private config: ModelConfig;
    private LLMClient: ChatOpenAI;
    constructor(configOverride?: ModelConfig) {
        this.config = configOverride ?? config;
        this.LLMClient = new ChatOpenAI({
            apiKey: this.config.apiKey,
            modelName: this.config.models.at(0),
            temperature: this.config.temperature,
            configuration: {
                baseURL: 'https://openrouter.ai/api/v1',
                defaultHeaders: {
                    'Referer': this.config.httpReferer,
                    'X-Title': this.config.xTitle,
                },
            },

            modelKwargs: {
                models: this.config.models,
                provider: this.config.provider,
            }
        });
    }

    async generateStructured<T>(
        systemPrompt: string,
        userPrompt: string,
        schema: z.ZodSchema<T>
    ){
         try{

            const agent = createAgent({
                model: this.LLMClient,
                tools: [],
                responseFormat: providerStrategy(schema),
            })
            const messages = [
                new SystemMessage(systemPrompt),
                new HumanMessage(userPrompt),
            ]
            const data = await agent.invoke({messages});

            return {
                success: true,
                data: data.structuredResponse
            }

         }catch(error){
            return {
                success: false,
                error: error instanceof Error ? error.message : String(error)
            }
         }
    }
}
