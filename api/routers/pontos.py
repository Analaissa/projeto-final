from  fastapi import APIRouter

router = APIRouter(
    prefix="/pontos",
    tags=["pontos"]
)

@router.get("/")
def listar_pontos():

 @router.get("/{id}")
 def buscar_ponto(id: int):
    return {"mensagem": f"Buscar ponto{id}"}

@router.post("/")
def cadastrar_ponto(dados: dict):
    return{"mensagem": "Ponto cadastrarado com sucesso!", "dados": dados }

@router.put("/{id}")
def atualizar_ponto(id: int, dados: dict):
    return {"mensagem": f"Ponto {id} atualizada!", "dados": dados}

@router.delete("/{id}")
def excluir_ponto(id: int):
   return {"mensagem": f"Ponto {id} excluido com sucesso!"}

@router.get("/")
def listar_pontos(
   regiao_id: int = None ,
   tipo: str = None 
):
  
 return {
    "mensagem": "Lista de pontos",
    "regiao_id": regiao_id,
    "tipo": tipo
   
}

