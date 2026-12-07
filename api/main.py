from fastapi import FastAPI
from database import engine, Base
from tags import tags
from routers import pontos
from fastapi.middleware.cors import CORSMiddleware

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="API Sistema de Ponto",
    description="API para gereciamento do sistema de ponto.",
    version="1.0.0",
    openapi_tags=tags,
)

# Configuração so CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Inclusão das rotas
app.include_router(pontos.router)

# Rota inicial
@app.get("/")
def raiz():
    return {"status": "online", "docs": "/docs", "versao": "1.0.0"}