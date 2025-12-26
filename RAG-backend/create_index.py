import os
from qdrant_client import QdrantClient
from dotenv import load_dotenv

load_dotenv()

client = QdrantClient(
    url=os.getenv("QDRANT_URL"),
    api_key=os.getenv("QDRANT_API_KEY")
)

client.create_payload_index(
    collection_name="rag_docs",
    field_name="metadata.user_id",
    field_type="keyword"
)

print("✅ Payload index created for metadata.user_id")