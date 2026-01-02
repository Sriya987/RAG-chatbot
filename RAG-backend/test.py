from langchain_ollama import OllamaEmbeddings

emb = OllamaEmbeddings(
    model="nomic-embed-text",
    base_url="http://localhost:11434"
)

print(len(emb.embed_query("hello world")))
