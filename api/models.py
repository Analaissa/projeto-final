from sqlalchemy import Column, Integer, String, Float, ForeignKey
from sqlalchemy.orm import relationship
from database import Base


class Regiao(Base):
    __tablename__ = "regioes"

    id = Column(Integer, primary_key=True, index=True)
    nome = Column(String, unique=True, nullable=False)

    pontos = relationship("PontoDescarte", back_populates="regiao")


class PontoDescarte(Base):
    __tablename__ = "pontos_descarte"

    id = Column(Integer, primary_key=True, index=True)
    nome = Column(String, nullable=False)
    endereco = Column(String, nullable=False)
    regiao_id = Column(Integer, ForeignKey("regioes.id"), nullable=False)
    tipos_aceitos = Column(String, nullable=False)  # ex.: "pilhas, baterias, celulares"
    horario = Column(String)
    contato = Column(String)
    fonte = Column(String, nullable=False)  # nome do site ou link da informação
    latitude = Column(Float)   # opcional (extra: mapa)
    longitude = Column(Float)  # opcional (extra: mapa)

    regiao = relationship("Regiao", back_populates="pontos")