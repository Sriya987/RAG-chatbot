from langchain_ollama import OllamaLLM

llm = OllamaLLM(model = "llama3.2",
                temperature=0.3,
                base_url="http://localhost:11434",
                num_predict=256)
