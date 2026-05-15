from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.workflow.graph import build_graph

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

graph = build_graph()

@app.post("/query")
def query_system(question: str):

    result = graph.invoke({
        "question": question
    })

    return {
        "answer": result["answer"]
    }