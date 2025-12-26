from fastapi import APIRouter
from pydantic import BaseModel
from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import StrOutputParser
from app.rag.llm import llm
from app.rag.vectorstore import get_vectorstore

router = APIRouter()

prompt = PromptTemplate(
    template="""
Use ONLY the following context to answer the question.
If the answer is not in the context, say "I don't know".

Context:
{context}

Question:
{question}
""",
    input_variables=["context", "question"],
)

class ChatRequest(BaseModel):
    user_id: str
    question: str

@router.post("/")
def chat(req: ChatRequest):
    vectorstore = get_vectorstore()

    retriever = vectorstore.as_retriever(
        search_kwargs={
            "k": 3,
            "filter": {
                "must": [
                    {"key": "metadata.user_id", "match": {"value": req.user_id}}
                ]
            }
        }
    )

    docs = retriever.invoke(req.question)
    context = "\n\n".join(d.page_content for d in docs)

    chain = prompt | llm | StrOutputParser()
    answer = chain.invoke({"context": context, "question": req.question})

    return {"answer": answer}
