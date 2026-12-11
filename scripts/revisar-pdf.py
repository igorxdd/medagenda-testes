"""Renderiza o documento e verifica cobertura textual e limites geométricos."""
import json
import math
from pathlib import Path
import pypdfium2 as pdfium
from pypdf import PdfReader
from PIL import Image, ImageOps, ImageDraw

ROOT=Path(__file__).resolve().parents[1]
PDF=ROOT/'output/pdf/MedAgenda_Entrega_2.pdf'
OUT=ROOT/'.runtime/qa-pdf/documento'
OUT.mkdir(parents=True,exist_ok=True)
r=PdfReader(PDF)
textos=[p.extract_text() or '' for p in r.pages]
texto='\n'.join(textos)
erros=[]
for n in range(1,118):
    cid=f'CT-{n:03}'
    if cid not in texto:erros.append('Caso ausente: '+cid)
for prefix,total in [('RF',15),('RN',19),('RNF',7)]:
    for n in range(1,total+1):
        rid=f'{prefix}{n:02}'
        if rid not in texto:erros.append('Requisito ausente: '+rid)
for nome in ['2.1.1 Identificação','2.1.2 Escopo','2.1.3 Análise','2.1.4 Abordagem','2.1.5 Critérios','2.1.6 Ambiente','2.1.7 Papéis','2.1.8 Gestão','2.3 Parte B','2.4 Parte C','2.5 Referências','2.6 Lista','3.1 Objetivo','3.2 Ambiente','3.3 Resultados','3.4 Análise','3.5 Lista']:
    if nome not in texto:erros.append('Seção ausente: '+nome)
for proibido in ['[Nome do','[número]','[https://','[preenchido','[link do','Solicitar acesso']:
    if proibido in texto:erros.append('Resíduo de modelo: '+proibido)
pdf=pdfium.PdfDocument(PDF)
amostras=[]
fora=[]
for i,page in enumerate(pdf):
    bitmap=page.render(scale=1.5)
    imagem=bitmap.to_pil()
    imagem.save(OUT/f'pagina-{i+1:03}.png')
    bitmap.close()
    tp=page.get_textpage()
    for n in range(tp.count_chars()):
        a,b,c,d=tp.get_charbox(n)
        if a < -1 or b < -1 or c > 597 or d > 843:
            fora.append({'pagina':i+1,'char':tp.get_text_range(n,1),'box':[a,b,c,d]})
    tp.close()
    amostras.append({'pagina':i+1,'caracteres':len(textos[i]),'casosNoCabecalho':sum(1 for linha in textos[i].splitlines() if linha.startswith('CT-') and len(linha)>10)})
    print(f'Página {i+1}/{len(pdf)}',flush=True)
    page.close()
pdf.close()
for inicio in range(0,len(r.pages),6):
    sheet=Image.new('RGB',(1350,1320),'#d7d7d7')
    d=ImageDraw.Draw(sheet)
    for k in range(6):
        n=inicio+k+1
        if n>len(r.pages):break
        im=Image.open(OUT/f'pagina-{n:03}.png').convert('RGB')
        im.thumbnail((430,610))
        x=(k%3)*450+(450-im.width)//2
        y=(k//3)*660+28
        sheet.paste(im,(x,y))
        d.text(((k%3)*450+18,(k//3)*660+7),f'Página {n}',fill='black')
    sheet.save(OUT/f'contato-{inicio//6+1:02}.png')
relatorio={'paginas':len(r.pages),'errosTextuais':erros,'caracteresForaDaPagina':fora,'amostras':amostras,'pdf':str(PDF),'tamanhoBytes':PDF.stat().st_size}
(OUT/'validacao.json').write_text(json.dumps(relatorio,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps({k:v for k,v in relatorio.items() if k!='amostras'},ensure_ascii=False))
if erros or fora:raise SystemExit(1)
