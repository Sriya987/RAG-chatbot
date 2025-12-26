import os
from qdrant_client import QdrantClient
from langchain_qdrant import QdrantVectorStore
from app.rag.embeddings import embeddings

def get_vectorstore():
    return QdrantVectorStore.from_existing_collection(
        url=os.getenv("QDRANT_URL"),
        api_key=os.getenv("QDRANT_API_KEY"),
        collection_name="rag_docs",
        embedding=embeddings,
    )
