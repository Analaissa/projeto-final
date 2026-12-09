"""Carga inicial do banco: cria as tabelas e cadastra regiões e pontos de descarte.

Uso (dentro da pasta api/):
    python popular_banco.py

Pode ser executado mais de uma vez: se já houver pontos, não duplica nada.
Pesquisa dos pontos feita em 07/12/2026.
"""
from database import SessionLocal, engine, Base
from models import Regiao, PontoDescarte

PONTOS = [
    {
        'nome': 'Estação Terminal Samambaia - Metrô-DF (PEV Reciclotech)',
        'endereco': 'QR 202, Área Especial, 1ª Avenida Sul, Centro Urbano - Samambaia Sul',
        'regiao': 'Samambaia',
        'tipos_aceitos': 'pilhas, baterias, celulares, cabos, carregadores, pequenos eletrônicos',
        'horario': 'Seg a Sáb, 5h30 às 23h30; Dom, 7h às 19h',
        'contato': '(61) 3353-7373',
        'fonte': 'Secti-DF / Programando o Futuro (programandoofuturo.org.br)',
    },
    {
        'nome': 'Instituto Federal de Brasília (IFB) - Campus Samambaia',
        'endereco': 'Rodovia DF-480, Lote 01, Setor de Múltiplas Atividades - Samambaia Sul',
        'regiao': 'Samambaia',
        'tipos_aceitos': 'computadores, placas eletrônicas, teclados, mouses, cabos, pilhas',
        'horario': 'Seg a Sex, 8h às 21h',
        'contato': '(61) 2103-2300',
        'fonte': 'Secti-DF / Programando o Futuro (programandoofuturo.org.br)',
    },
    {
        'nome': 'Santa Maria Shopping (PEV Reciclotech)',
        'endereco': 'Avenida Alagados, CL 115 - Santa Maria',
        'regiao': 'Santa Maria',
        'tipos_aceitos': 'pilhas, baterias, celulares, carregadores, periféricos',
        'horario': 'Seg a Sáb, 9h às 21h; Dom, 12h às 18h',
        'contato': '(61) 3394-1100',
        'fonte': 'Secti-DF / Programando o Futuro (programandoofuturo.org.br)',
    },
    {
        'nome': 'Sede Zero Impacto - Polo JK (Logística Reversa ABREE)',
        'endereco': 'Trecho 01, Conjunto 05, Lote 01, Polo JK - Santa Maria',
        'regiao': 'Santa Maria',
        'tipos_aceitos': 'computadores, monitores, placas eletrônicas, eletroeletrônicos, eletrodomésticos',
        'horario': 'Seg a Sex, 8h às 17h',
        'contato': '(61) 3301-3584',
        'fonte': 'Sema-DF / Zero Impacto (sema.df.gov.br)',
    },
    {
        'nome': 'Administração Regional de Sobradinho / Biblioteca Van Gogh',
        'endereco': 'Quadra 08, Área Especial - Sobradinho I',
        'regiao': 'Sobradinho',
        'tipos_aceitos': 'pilhas, baterias, celulares, cabos, pequenos eletroeletrônicos',
        'horario': 'Seg a Sex, 8h às 18h',
        'contato': '(61) 3487-1144',
        'fonte': 'Secti-DF / Reciclotech (secti.df.gov.br)',
    },
    {
        'nome': 'Parque Ecológico de Sobradinho (PEV Reciclotech)',
        'endereco': 'Quadra 02, Conjunto 04, Lote 01, Bloco B - Sobradinho',
        'regiao': 'Sobradinho',
        'tipos_aceitos': 'pilhas, baterias, celulares, carregadores, pequenos eletrônicos',
        'horario': 'Todos os dias, 6h às 18h',
        'contato': '(61) 3387-1200',
        'fonte': 'Secti-DF / Programando o Futuro (programandoofuturo.org.br)',
    },
    {
        'nome': 'Administração Regional do Riacho Fundo I',
        'endereco': 'AC 03, CLN 07, Bloco A/B, S/N - Riacho Fundo I',
        'regiao': 'Riacho Fundo I',
        'tipos_aceitos': 'pilhas, baterias, celulares, cabos, periféricos',
        'horario': 'Seg a Sex, 8h às 18h',
        'contato': '(61) 3399-1100',
        'fonte': 'Secti-DF / Green Eletron (secti.df.gov.br)',
    },
    {
        'nome': 'Instituto Federal de Brasília (IFB) - Campus Riacho Fundo',
        'endereco': 'Avenida Cedro, AE 15, QS 16 - Riacho Fundo I',
        'regiao': 'Riacho Fundo I',
        'tipos_aceitos': 'computadores, placas eletrônicas, cabos, pilhas, baterias',
        'horario': 'Seg a Sex, 8h às 21h',
        'contato': '(61) 2103-2340',
        'fonte': 'Secti-DF / Reciclotech (secti.df.gov.br)',
    },
    {
        'nome': 'UBS 01 - Riacho Fundo II (PEV Reciclotech)',
        'endereco': '3ª Etapa, QS 09 - Riacho Fundo II',
        'regiao': 'Riacho Fundo II',
        'tipos_aceitos': 'pilhas, baterias, celulares, carregadores, pequenos eletrônicos',
        'horario': 'Seg a Sex, 7h às 19h',
        'contato': '(61) 3434-7000',
        'fonte': 'Secti-DF / Reciclotech (secti.df.gov.br)',
    },
    {
        'nome': 'Casas Bahia - Recanto das Emas (Coletor Green Eletron)',
        'endereco': 'Quadra 103, Conjunto 16, S/N - Recanto das Emas',
        'regiao': 'Recanto das Emas',
        'tipos_aceitos': 'pilhas, baterias, celulares, carregadores, pequenos eletroeletrônicos',
        'horario': 'Seg a Sáb, 9h às 19h',
        'contato': '(61) 3333-1500',
        'fonte': 'Green Eletron (greeneletron.org.br)',
    },
    {
        'nome': 'Administração Regional do Núcleo Bandeirante',
        'endereco': '3ª Avenida, Praça São Roque, Projeção II - Núcleo Bandeirante',
        'regiao': 'Núcleo Bandeirante',
        'tipos_aceitos': 'pilhas, baterias, celulares, cabos, periféricos',
        'horario': 'Seg a Sex, 8h às 18h',
        'contato': '(61) 3386-1100',
        'fonte': 'Secti-DF / Reciclotech (secti.df.gov.br)',
    },
    {
        'nome': 'Administração Regional do Paranoá',
        'endereco': 'Praça Central, S/N, Lote 01 - Paranoá',
        'regiao': 'Paranoá',
        'tipos_aceitos': 'pilhas, baterias, celulares, carregadores, pequenos eletrônicos',
        'horario': 'Seg a Sex, 8h às 18h',
        'contato': '(61) 3369-1100',
        'fonte': 'Secti-DF / Programando o Futuro (programandoofuturo.org.br)',
    },
    {
        'nome': 'Administração Regional de São Sebastião',
        'endereco': 'Quadra 101, Conjunto 01, Lote 01, Residencial Oeste - São Sebastião',
        'regiao': 'São Sebastião',
        'tipos_aceitos': 'pilhas, baterias, celulares, cabos, pequenos eletroeletrônicos',
        'horario': 'Seg a Sex, 8h às 18h',
        'contato': '(61) 3335-1100',
        'fonte': 'Secti-DF / Programando o Futuro (programandoofuturo.org.br)',
    },
    {
        'nome': 'Administração Regional do Lago Sul',
        'endereco': 'SHIS QI 11, Área Especial 01 - Lago Sul',
        'regiao': 'Lago Sul',
        'tipos_aceitos': 'pilhas, baterias, celulares, carregadores, periféricos',
        'horario': 'Seg a Sex, 8h às 18h',
        'contato': '(61) 3364-1100',
        'fonte': 'Secti-DF / Reciclotech (secti.df.gov.br)',
    },
    {
        'nome': 'Shopping Gilberto Salomão (Coletor Green Eletron)',
        'endereco': 'SHIS QI 05, Conjunto 16, Lote 05 - Lago Sul',
        'regiao': 'Lago Sul',
        'tipos_aceitos': 'pilhas, baterias, celulares, fones, pequenos eletrônicos',
        'horario': 'Seg a Sáb, 10h às 22h; Dom, 12h às 20h',
        'contato': '(61) 3364-4000',
        'fonte': 'Green Eletron (greeneletron.org.br)',
    },
    {
        'nome': 'Posto Cascol - QI 13/14 Lago Sul (PEV Zero Impacto)',
        'endereco': 'SHIS EPDB QI 13 / QL 14, Lote 01 - Lago Sul',
        'regiao': 'Lago Sul',
        'tipos_aceitos': 'pilhas, baterias, celulares, cabos, pequenos eletroeletrônicos',
        'horario': 'Todos os dias, 6h às 22h',
        'contato': '(61) 3364-2000',
        'fonte': 'Sema-DF / Zero Impacto (sema.df.gov.br)',
    },
]


def popular():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        if db.query(PontoDescarte).count() > 0:
            print("Banco já populado. Nada a fazer.")
            return

        regioes = {}
        for p in PONTOS:
            nome_regiao = p["regiao"]
            if nome_regiao not in regioes:
                regiao = db.query(Regiao).filter_by(nome=nome_regiao).first()
                if regiao is None:
                    regiao = Regiao(nome=nome_regiao)
                    db.add(regiao)
                    db.flush()
                regioes[nome_regiao] = regiao

            dados = {k: v for k, v in p.items() if k != "regiao"}
            db.add(PontoDescarte(regiao_id=regioes[nome_regiao].id, **dados))

        db.commit()
        print(f"{len(regioes)} regiões e {len(PONTOS)} pontos cadastrados.")
    finally:
        db.close()


if __name__ == "__main__":
    popular()