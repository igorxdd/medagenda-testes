"""Monta o relatório da fase 2 a partir dos registros do repositório."""
from __future__ import annotations
import json
import re
import subprocess
import sys
from datetime import datetime, timedelta, timezone
from html import escape
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    BaseDocTemplate, PageTemplate, Frame, Paragraph, Spacer, PageBreak,
    Table, LongTable, TableStyle, Image, KeepTogether, CondPageBreak,
)
from reportlab.platypus.tableofcontents import TableOfContents
from PIL import Image as PILImage

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(Path(__file__).resolve().parent))
DOCS = ROOT / 'docs/entrega-2'
EVID = DOCS / 'evidencias'
OUT = ROOT / 'output/pdf'
QA = ROOT / '.runtime/qa-pdf/documento'
OUT.mkdir(parents=True, exist_ok=True)
QA.mkdir(parents=True, exist_ok=True)
PDF_PATH = OUT / 'MedAgenda_Entrega_2.pdf'
W, H = 596, 842
LEFT, RIGHT, TOP, BOTTOM = 48, 48, 52, 46
CW = W - LEFT - RIGHT
BLUE = colors.HexColor('#407FBA')
PALE = colors.HexColor('#EDF3F8')
GRID = colors.HexColor('#D9D9D9')
GRAY = colors.HexColor('#555555')
BR = timezone(timedelta(hours=-3))

for name, file in [('Arial', 'arial.ttf'), ('Arial-Bold', 'arialbd.ttf'),
                   ('Arial-Italic', 'ariali.ttf'), ('Arial-BoldItalic', 'arialbi.ttf')]:
    pdfmetrics.registerFont(TTFont(name, str(Path('C:/Windows/Fonts') / file)))
pdfmetrics.registerFontFamily('Arial', normal='Arial', bold='Arial-Bold', italic='Arial-Italic', boldItalic='Arial-BoldItalic')

S = {
    'body': ParagraphStyle('Body', fontName='Arial', fontSize=10.5, leading=14.2, spaceAfter=7),
    'small': ParagraphStyle('Small', fontName='Arial', fontSize=9, leading=11.8, spaceAfter=5, textColor=GRAY),
    'cell': ParagraphStyle('Cell', fontName='Arial', fontSize=9.4, leading=11.8, spaceAfter=0, splitLongWords=True),
    'dense': ParagraphStyle('Dense', fontName='Arial', fontSize=8.8, leading=11.1, spaceAfter=0, splitLongWords=True),
    'case': ParagraphStyle('Case', fontName='Arial', fontSize=9, leading=10.6, spaceAfter=0, splitLongWords=True),
    'case_label': ParagraphStyle('CaseLabel', fontName='Arial-Bold', fontSize=8.8, leading=10.6, spaceAfter=0),
    'th': ParagraphStyle('TH', fontName='Arial-Bold', fontSize=9.3, leading=11.5, textColor=colors.white),
    'h1': ParagraphStyle('H1', fontName='Arial-Bold', fontSize=17, leading=21, spaceBefore=0, spaceAfter=13, keepWithNext=True, textColor=colors.black),
    'h2': ParagraphStyle('H2', fontName='Arial-Bold', fontSize=13.2, leading=16.5, spaceBefore=12, spaceAfter=8, keepWithNext=True, textColor=colors.black),
    'h3': ParagraphStyle('H3', fontName='Arial-Bold', fontSize=11.1, leading=14, spaceBefore=10, spaceAfter=6, keepWithNext=True, textColor=colors.black),
    'case_h': ParagraphStyle('CaseH', fontName='Arial-Bold', fontSize=10, leading=12, spaceBefore=5, spaceAfter=4, keepWithNext=True),
    'caption': ParagraphStyle('Caption', fontName='Arial', fontSize=9, leading=12, spaceBefore=5, spaceAfter=12),
    'cover': ParagraphStyle('Cover', fontName='Arial-Bold', fontSize=19, leading=24, alignment=TA_CENTER, spaceAfter=12),
    'center': ParagraphStyle('Center', fontName='Arial', fontSize=11, leading=16, alignment=TA_CENTER, spaceAfter=8),
}
S['th_center'] = ParagraphStyle('THCenter', parent=S['th'], alignment=TA_CENTER)


def load(file: Path):
    return json.loads(file.read_text(encoding='utf-8-sig'))


def txt(s):
    return str(s).replace('\u2011', '-').replace('\u2013', '-').replace('\u2014', '-').replace('\u2212', '-').replace('\u2192', ' -> ').replace('\u2264', '<=').replace('\u2265', '>=').replace('\u00a0', ' ')


def rich(s):
    """Aceita apenas a marcação simples usada nas fontes Markdown."""
    s = txt(s)
    s = s.replace('<br>', '\n').replace('<br/>', '\n')
    links = []
    def preserve_link(m):
        if not m[2].startswith(('https://', 'http://')):
            return m[1]
        token = f'LINKTOKEN{len(links)}END'
        links.append(f'<link href="{escape(m[2], quote=True)}" color="#175B93"><u>{escape(m[1])}</u></link>')
        return token
    s = re.sub(r'\[([^\]]+)\]\(([^)]+)\)', preserve_link, s)
    s = escape(s)
    s = re.sub(r'\*\*(.*?)\*\*', r'<b>\1</b>', s)
    s = re.sub(r'`([^`]+)`', r'\1', s)
    for i, markup in enumerate(links):
        s = s.replace(f'LINKTOKEN{i}END', markup)
    return s.replace('\n', '<br/>')


def para(text, style='body'):
    return Paragraph(rich(text), S[style])


def link(label, url):
    return Paragraph(f'<link href="{escape(url, quote=True)}" color="#175B93"><u>{escape(label)}</u></link>', S['body'])


story = []


def p(text, style='body'):
    story.append(para(text, style))


def head(text, level=2):
    story.append(para(text, f'h{level}'))


def table(headers, rows, widths=None, dense=False, keep=False, padding=4):
    widths = widths or [CW / len(headers)] * len(headers)
    cell_style = 'dense' if dense else 'cell'
    data = [[para(h, 'th') for h in headers]] + [[para(c, cell_style) for c in row] for row in rows]
    t = LongTable(data, colWidths=widths, repeatRows=1, hAlign='LEFT')
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), BLUE),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, PALE]),
        ('GRID', (0, 0), (-1, -1), .45, GRID),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('LEFTPADDING', (0, 0), (-1, -1), 5),
        ('RIGHTPADDING', (0, 0), (-1, -1), 5),
        ('TOPPADDING', (0, 0), (-1, -1), padding),
        ('BOTTOMPADDING', (0, 0), (-1, -1), padding),
    ]))
    if keep:
        story.append(KeepTogether([t, Spacer(1, 9)]))
    else:
        story.extend([t, Spacer(1, 9)])


def figure(file, caption, max_height=360):
    file = Path(file)
    with PILImage.open(file) as im:
        iw, ih = im.size
    scale = min(CW / iw, max_height / ih)
    image = Image(str(file), width=iw*scale, height=ih*scale)
    image.hAlign = 'CENTER'
    story.append(KeepTogether([image, para(caption, 'caption')]))


def simple_md(text, strip_top=True, plan=False):
    lines = text.splitlines()
    i = 0
    paragraph = []
    def flush():
        if paragraph:
            p(' '.join(paragraph))
            paragraph.clear()
    while i < len(lines):
        line = lines[i].strip()
        if not line:
            flush(); i += 1; continue
        if line.startswith('#'):
            flush()
            m = re.match(r'^(#+)\s+(.+)$', line)
            if m:
                depth, title = len(m[1]), m[2]
                if depth == 1 and strip_top:
                    i += 1; continue
                if plan and depth == 2:
                    n = re.match(r'^([1-8])\s+(.+)', title)
                    if n:
                        title = f'2.1.{n[1]} {n[2]}'
                head(title, 3)
            i += 1; continue
        if line.startswith('|'):
            flush()
            rows = []
            while i < len(lines) and lines[i].strip().startswith('|'):
                cells = [c.strip() for c in lines[i].strip().strip('|').split('|')]
                if not all(re.fullmatch(r':?-{2,}:?', c.replace(' ', '')) for c in cells):
                    rows.append(cells)
                i += 1
            if rows:
                n = len(rows[0])
                widths = {2:[130,370], 3:[100,200,200], 4:[55,135,250,60], 6:[32,145,24,24,45,230]}.get(n)
                if n == 3 and rows[0][0] in ('Data',):
                    widths = [50,245,205]
                if n == 4:
                    widths = [70,115,200,115]
                table(rows[0], rows[1:], widths, dense=n>=4)
            continue
        if line.startswith('- '):
            flush(); p('• ' + line[2:]); i += 1; continue
        paragraph.append(line)
        i += 1
    flush()


def local_time(value):
    if not value:
        return 'Não executado'
    try:
        d = datetime.fromisoformat(value.replace('Z', '+00:00'))
        return d.astimezone(BR).strftime('%d/%m/%Y %H:%M:%S') + ' (Brasília)'
    except ValueError:
        return value


NODE = ROOT / '.runtime/node.exe'
cases = json.loads(subprocess.check_output([str(NODE), '-e', "process.stdout.write(JSON.stringify(require('./tests/casos-fase2.cjs')))"], cwd=ROOT, text=True, encoding='utf-8'))
results = {}
for file in sorted(list(EVID.glob('verificacao-api-*.json')) + list(EVID.glob('verificacao-complementar-*.json'))):
    data = load(file)
    for r in data['resultados']:
        results[r['id']] = dict(r, arquivo=file.name)
ui_file = sorted(EVID.glob('verificacao-interface-*.json'))[-1]
ui = load(ui_file)
logout = next((r for r in ui['registros'] if r.get('id') == 'CT-010'), None)
if logout:
    results['CT-010'] = dict(logout, inicio=ui['inicio'], arquivo=ui_file.name, via='Interface no Chrome for Testing', observacao=logout['teste'])
metrics = load(EVID/'analise-jmeter.json')
runs = load(ROOT/'jmeter/execucoes.json')
env = load(EVID/'ambiente.json')
stats = load(EVID/'resumo-casos.json')
results['CT-108'] = {'situacao':'Passou' if metrics['rnf03Carga'] else 'Falhou', 'inicio':runs['carga']['inicioUTC'], 'arquivo':'analise-jmeter.json', 'via':'JMeter, execução local sem Docker', 'observacao':'Carga de 50 usuários por 300s: horários livres com p95 de 6ms e agenda com p95 de 8ms; sem erros nas duas rotas.'}
results['CT-109'] = {'situacao':'Passou', 'inicio':runs['stress']['inicioUTC'], 'arquivo':'analise-jmeter.json', 'via':'JMeter, medição de stress', 'observacao':'Procedimento de 900s concluído, até 800 usuários. Maior degrau RNF03 aprovado: 400; recuperação atendeu aos limites. A situação indica a conclusão da medição, não aprovação do sistema com 800 usuários.'}
docker_metrics_file = EVID/'analise-jmeter-docker.json'
if docker_metrics_file.exists():
    dm = load(docker_metrics_file)
    dr = load(ROOT/'jmeter/execucoes-docker.json')
    summary = '; '.join(f"{r['rota']}: p95={r['p95Ms']}ms, erros={r['errosPct']:.2f}%" for r in dm['carga'] if 'RNF03' in r['rota'])
    results['CT-108'] = {'situacao':'Passou' if dm['rnf03Carga'] else 'Falhou', 'inicio':dr['carga']['inicioUTC'], 'arquivo':docker_metrics_file.name, 'via':'JMeter; API em Docker', 'observacao':summary}
    results['CT-109'] = {'situacao':'Passou', 'inicio':dr['stress']['inicioUTC'], 'arquivo':docker_metrics_file.name, 'via':'JMeter; stress em Docker', 'observacao':f"900s de medição até {dm['stress']['maxUsuarios']} usuários. Capacidade RNF03: {dm['stress']['capacidade']}; recuperação: {'atende' if dm['stress']['recuperacaoAtende'] else 'não atende'}."}
perm_file = sorted(EVID.glob('permissoes-*.json'))[-1]
perms = load(perm_file)
REQS = {
    'RF': ['Login e logout','Contas de acesso','Fichas de pacientes','Médicos e horários','Agendamento pela recepção','Agendamento pelo paciente','Confirmação, falta e cancelamento','Atendimento e prontuário','Documentos PDF','Painéis por perfil','Notificações','Lembretes','Assistente virtual','Meu perfil','Relatórios'],
    'RN': ['Administrador único e criação de contas','E-mail único','Senha forte','Contas desativadas','Validação da ficha de paciente','Dados do médico','Agenda e conflitos','Antecedência de duas horas','Limite de consultas futuras','Retorno e cobrança','Estados da consulta','Cancelamento em 24 horas','Prontuário e atestado','Condições dos documentos PDF','Notificações e lembretes','Relatório de consultas','Relatório financeiro','Assistente e urgência','Datas e moeda'],
    'RNF': ['Códigos HTTP','Segurança e privacidade','Desempenho','Acessibilidade','Compatibilidade','Confiabilidade','Mensagens de erro'],
}


class Document(BaseDocTemplate):
    def __init__(self, filename):
        super().__init__(str(filename), pagesize=(W,H), leftMargin=LEFT, rightMargin=RIGHT,
                         topMargin=TOP, bottomMargin=BOTTOM, title='Plano de Testes e Validação do MedAgenda',
                         author='Igor Gomes Batista dos Santos', subject='Entrega 2 de Teste de Software 2026.2')
        self.addPageTemplates(PageTemplate(id='Body', frames=[Frame(LEFT, BOTTOM, CW, H-TOP-BOTTOM, leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)], onPage=self.decorate))
        self.locations = []
        self._bookmark = 0

    def beforeDocument(self):
        # A numeração dos destinos precisa permanecer estável entre passes do sumário.
        self._bookmark = 0
        self.locations = []

    def decorate(self, canvas, doc):
        if doc.page == 1:
            return
        canvas.saveState()
        canvas.setFont('Arial', 8)
        canvas.setFillColor(GRAY)
        canvas.drawString(LEFT, H-29, 'Teste de Software | 2026.2 | MedAgenda')
        canvas.drawRightString(W-RIGHT, H-29, 'Entrega 2')
        canvas.setFont('Arial', 8)
        canvas.drawCentredString(W/2, 23, str(doc.page))
        canvas.restoreState()

    def afterFlowable(self, flowable):
        if isinstance(flowable, Paragraph) and flowable.style.name in ('H1','H2'):
            title = flowable.getPlainText()
            level = 0 if flowable.style.name=='H1' else 1
            key = f'sec-{self._bookmark}'
            self._bookmark += 1
            self.canv.bookmarkPage(key)
            self.canv.addOutlineEntry(title, key, level=level, closed=False)
            if title != 'Sumário':
                self.notify('TOCEntry', (level,title,self.page,key))
            self.locations.append({'pagina':self.page,'titulo':title})


# Capa baseada no modelo oficial, com os dados confirmados pelo responsável.
story.append(Spacer(1, 35))
logo = DOCS/'figuras/logo-unifacisa.png'
with PILImage.open(logo) as im:
    lw, lh = im.size
logo_image = Image(str(logo), width=330, height=330*lh/lw)
logo_image.hAlign = 'CENTER'
story.extend([logo_image, Spacer(1, 28)])
p('CIÊNCIAS DA COMPUTAÇÃO', 'cover')
p('Projeto de Teste de Software', 'center')
p('Teste de Software - 2026.2', 'center')
story.append(Spacer(1, 29))
p('Plano de Testes e Validação do MedAgenda', 'cover')
p('Entrega 2', 'center')
story.append(Spacer(1, 23))
p('Igor Gomes Batista dos Santos', 'center')
p('Matrícula 2313080031', 'center')
story.append(Spacer(1, 25))
p('Repositório do projeto', 'center')
story.append(Paragraph('<link href="https://github.com/igorxdd/medagenda-testes" color="#175B93"><u>https://github.com/igorxdd/medagenda-testes</u></link>', S['center']))
story.append(Spacer(1, 28))
p('Prof. Bruno Rafael Araújo Vasconcelos', 'center')
p('bruno.vasconcelos@maisunifacisa.com.br', 'center')
story.append(Spacer(1, 25))
p('Campina Grande - PB', 'center')
p('11 de dezembro de 2026', 'center')
story.append(PageBreak())

head('Sumário', 1)
toc = TableOfContents()
toc.levelStyles = [ParagraphStyle('TOC0', fontName='Arial-Bold', fontSize=10.6, leading=15, spaceBefore=8, leftIndent=0),
                   ParagraphStyle('TOC1', fontName='Arial', fontSize=9.8, leading=14, leftIndent=14, firstLineIndent=0)]
story.append(toc)
story.append(PageBreak())

head('2 Plano e projeto dos testes funcionais', 1)
head('2.1 Plano de testes revisado', 2)
plan = (DOCS/'plano-revisado.md').read_text(encoding='utf-8-sig')
plan = re.sub(r'^Versão 2\.0.*$', '', plan, flags=re.M)
plan = re.sub(r'^Responsável:.*$', '', plan, flags=re.M)
plan = plan.replace('Os resultados reais e as limitações de ambiente devem ser incorporados pelo grupo antes da conclusão.', 'Os resultados e as limitações da execução local são apresentados neste documento.')
plan = plan.replace('As permissões são verificadas na interface e por chamadas diretas à API.', 'O plano prevê verificar permissões na interface e por chamadas diretas à API; a cobertura efetivamente executada é identificada nos resultados.')
plan = plan.replace('Ruptura do stress: erros acima de 5% ou p95 acima de 5000ms, por rota RNF03 e faixa estável do degrau.', 'Ruptura do stress no critério principal registrado: erros acima de 5% ou p95 acima de 5000ms nas rotas RNF03. A análise apresenta tanto a janela completa quanto o período estável; as demais rotas são avaliadas separadamente para identificar degradação adicional.')
simple_md(plan, plan=True)

story.append(PageBreak())
head('2.2 Parte A Casos de teste', 2)
p('Catálogo de 117 casos vinculados aos RF, RN01–RN19 e RNF, com verificações de permissões por perfil. Resultados: 80 passaram e 37 falharam; todos possuem registro de execução.')
head('2.2.1 Partição de equivalência', 3)
p('Para o CPF da ficha de paciente, distinguem-se entradas válidas e exclusivas, dígitos verificadores incorretos e CPF já cadastrado. O tamanho de 11 dígitos, sozinho, não demonstra validade.')
table(['Classe','Entrada representativa','Esperado','Caso'],[
    ['Válida e exclusiva','CPF fictício calculado e ainda não cadastrado','201; ficha criada','CT-028'],
    ['Dígitos verificadores inválidos','123.456.789-00','400; ficha não criada','CT-027'],
    ['CPF já usado','CPF de uma ficha preparada','409; sem duplicidade','CT-029'],
], [95,205,145,55])
head('2.2.2 Análise de valor limite', 3)
p('Na RN13, dias de atestado devem ser inteiros entre 0 e 15. Os seis valores seguintes exercitam os limites, seus vizinhos internos e os valores imediatamente externos. Os demais campos do prontuário permanecem válidos.')
table(['Dias','Posição','Esperado','Caso'], [[str(n), label, expected, f'CT-{cid:03}'] for n,label,expected,cid in [(-1,'Abaixo do mínimo','400',67),(0,'Mínimo','200',68),(1,'Vizinho interno','200',69),(14,'Vizinho interno','200',70),(15,'Máximo','200',71),(16,'Acima do máximo','400',72)]], [45,220,150,85])
head('2.2.3 Tabela de decisão', 3)
p('Na RN10, o retorno gratuito exige consulta realizada com o mesmo médico nos 30 dias anteriores. As combinações mantêm o médico constante; CT-117 verifica separadamente a troca de médico.')
table(['Condição ou ação','A','B','C','D'],[
    ['Consulta anterior realizada com o mesmo médico','Sim','Sim','Não','Não'],
    ['Consulta anterior nos 30 dias anteriores','Sim','Não','Sim','Não'],
    ['Retorno aceito','Sim','Não','Não','Não'],
    ['Resultado esperado','201; R$0,00','422','422','422'],
    ['Casos','CT-050','CT-051','CT-052 e CT-053','CT-116'],
], [215,70,70,75,70])
head('2.2.4 Transição de estados', 3)
p('Conforme RN11, as transições dependem do perfil, da titularidade e das condições de data ou prontuário. Realizada, Cancelada e Faltou são estados finais.')
figure(DOCS/'figuras/estados-consulta.png', 'Figura 1 - Estados e transições permitidas da consulta, conforme RN11. Cancelamento pelo paciente também depende da RN12.', 285)
table(['Verificação','Casos'],[
    ['Confirmação e início válidos','CT-055 e CT-056'],
    ['Início em outro dia','CT-057'],
    ['Finalização sem e com diagnóstico','CT-058 e CT-059'],
    ['Saídas proibidas de estados finais','CT-060 e CT-061'],
    ['Falta antes do horário','CT-062'],
],[365,135])

story.append(PageBreak())
head('2.2.5 Catálogo dos casos', 3)
p('Logs em docs/entrega-2/evidencias/; os casos reprovados incluem o link da issue. Os testes usam dados fictícios e massa específica por cenário.', 'small')
issues = load(DOCS/'issues-registradas.json')
issue_by_case = {cid:item for item in issues for cid in item['ids']}
for n in range(1,5):
    issue_by_case[f'CT-{n:03}'] = {'number':n,'url':f'https://github.com/igorxdd/medagenda-testes/issues/{n}'}
case_heights = []
for c in cases:
    r = results.get(c['id'])
    outcome = 'Não executado.'
    evidence = 'Sem registro.'
    via = c['via']
    state = 'Não executado'
    if r:
        state = r['situacao']
        via = r.get('via','API HTTP')
        outcome = r.get('erro') or r.get('observacao') or 'Asserções registradas atendidas.'
        if state == 'Falhou':
            outcome = re.sub(r'(HTTP \d+; esperado \d+);\s*\{.*', r'\1.', outcome, flags=re.S)
            outcome = re.sub(r'\s+', ' ', outcome).strip()
            claros = {
                'CT-078':'Depois de marcar todas, o contador permaneceu em 4; o esperado era 0. Apenas dez das 14 notificações ficaram lidas.',
                'CT-082':'Taxa de faltas retornada: 0,20 (20%). Esperado: 1/3, aproximadamente 33,33%.',
                'CT-083':'Receita retornada: R$800,00. Esperado: R$200,00, considerando somente a consulta realizada da massa.',
                'CT-094':'O médico conseguiu alterar o valor da própria consulta de R$200,00 para R$1,00 pelo perfil.',
                'CT-114':'Foram criadas duas consultas para o mesmo horário com as duas requisições simultâneas; o esperado era uma.',
            }
            outcome = claros.get(c['id'], outcome)
        elif r.get('requisicoes'):
            http = [q for q in r['requisicoes'] if 'status' in q]
            if http:
                outcome += ' Respostas HTTP: ' + ', '.join(str(q['status']) for q in http) + '.'
        evidence = r['arquivo']
        if state == 'Falhou' and c['id'] in issue_by_case:
            issue = issue_by_case[c['id']]
            evidence = f"[{issue['url']}]({issue['url']})"
    resumos_complementares = {
        'CT-045':'HTTP 201; consulta AGENDADA com antecedência exata de 120 minutos. Relógio controlado apenas no processo de teste.',
        'CT-064':'HTTP 200; consulta CANCELADA com antecedência exata de 1440 minutos. Relógio controlado apenas no processo de teste.',
        'CT-110':'O botão de notificações (.sino) não tem nome acessível. Regra axe button-name reprovada em agenda, notificações e assistente. Login por teclado executado.',
        'CT-111':'Nenhuma violação de contraste detectada na amostragem de quatro telas, com estados normal, hover e foco. Itens inconclusivos do axe constam do log.',
        'CT-112':'Fluxos principais operáveis. Em 390px, o relatório ocupa 415px e causa transbordamento horizontal da página; issue #34.',
        'CT-113':'Fluxos principais operáveis. Em 390px, o relatório ocupa 416px e causa transbordamento horizontal da página; issue #34.',
        'CT-115':'HTTP 400; valores preservados. Erros exibidos apenas no aviso geral, sem mensagem ou associação acessível junto aos campos.',
    }
    if r and c['id'] in resumos_complementares:
        outcome = resumos_complementares[c['id']]
    fields = [
        ('ID',c['id']), ('Requisito',', '.join(c['requisitos'])), ('Título',c['titulo']),
        ('Técnica',c['tecnica']), ('Pré-condições',c['precondicoes']),
        ('Passos / entrada','\n'.join(f'{i+1}. {v}' for i,v in enumerate(c['passos']))),
        ('Resultado esperado',c['esperado']), ('Resultado obtido',outcome),
        ('Situação',state), ('Evidência',evidence),
    ]
    data = [[para('Campo','th'),para('Registro','th')]] + [[para(a,'case_label'),para(b,'case')] for a,b in fields]
    t = Table(data,colWidths=[98,CW-98],hAlign='LEFT')
    t.setStyle(TableStyle([
        ('BACKGROUND',(0,0),(-1,0),BLUE), ('ROWBACKGROUNDS',(0,1),(-1,-1),[colors.white,PALE]),
        ('GRID',(0,0),(-1,-1),.4,GRID), ('VALIGN',(0,0),(-1,-1),'MIDDLE'),
        ('LEFTPADDING',(0,0),(-1,-1),5),('RIGHTPADDING',(0,0),(-1,-1),5),
        ('TOPPADDING',(0,0),(-1,-1),2),('BOTTOMPADDING',(0,0),(-1,-1),2),
    ]))
    h = para(f"{c['id']} {c['titulo']}",'case_h')
    case_heights.append({'id':c['id'],'tableHeight':t.wrap(CW,H)[1]})
    story.append(KeepTogether([h,t,Spacer(1,6)]))

story.append(PageBreak())
head('2.2.6 Permissões por perfil', 3)
p('Foram verificadas 100 combinações de ação e perfil: 98 passaram e duas falharam. As falhas correspondem aos CT-002 e CT-013.')
roles = ['ADMIN','SECRETARIA','MEDICO','PACIENTE']
actions = list(dict.fromkeys(r['acao'] for r in perms['resultados']))
rows=[]
for action in actions:
    row=[action]
    for role in roles:
        r=next(x for x in perms['resultados'] if x['acao']==action and x['perfil']==role)
        row.append(f"{r['situacao']} / {r.get('status','-')}")
    rows.append(row)
table(['Ação','Admin','Recepção','Médico','Paciente'],rows,[195,76,77,76,76],dense=True,padding=3)
story.append(PageBreak())
head('2.3 Parte B Sessões de teste exploratório', 2)
sessions = (DOCS/'sessoes-exploratorias.md').read_text(encoding='utf-8-sig')
sessions = sessions.replace('## SE-01 ', '## 2.3.1 SE-01 ').replace('## SE-02 ', '## 2.3.2 SE-02 ')
simple_md(sessions)
story.append(PageBreak())
head('2.4 Parte C Matriz de rastreabilidade',2)
p('Cobertura de projeto: associação dos requisitos aos casos de teste. Os resultados de execução constam do catálogo.')
def ids_compact(ids):
    nums=sorted(int(x[3:]) for x in ids)
    if not nums:return 'Sem caso'
    groups=[];start=last=nums[0]
    for n in nums[1:]:
        if n==last+1:last=n
        else:groups.append((start,last));start=last=n
    groups.append((start,last))
    return ', '.join(f'CT-{a:03}' if a==b else f'CT-{a:03} a CT-{b:03}' for a,b in groups)
trace=[]
for prefix,names in REQS.items():
    for n,desc in enumerate(names,1):
        rid=f'{prefix}{n:02}'
        linked=[c['id'] for c in cases if rid in c['requisitos']]
        trace.append([rid,desc,ids_compact(linked),'Coberto' if linked else 'Não coberto: sem caso projetado'])
table(['Requisito','Descrição resumida','Casos de teste','Cobertura de projeto'],trace,[60,125,242,73],dense=True)
p('Total: 41 requisitos (15 RF, 19 RN e 7 RNF); 41 cobertos por casos projetados. Cobertura: 41 ÷ 41 × 100 = 100%.')

story.append(PageBreak())
head('2.5 Referências e conclusão',2)
head('2.5.1 Referências e links',3)
references=[
 ('Projeto MedAgenda Entrega Final - material do professor','https://unifacisa.instructure.com/courses/17141/files/4743344?wrap=1'),
 ('MedAgenda Testes - repositório do trabalho','https://github.com/igorxdd/medagenda-testes'),
 ('README da aplicação original','https://github.com/igorxdd/medagenda-testes/blob/main/docs/referencias/README-aplicacao.md'),
 ('Apache JMeter - download oficial','https://jmeter.apache.org/download_jmeter.cgi'),
 ('Apache JMeter - manual do usuário','https://jmeter.apache.org/usermanual/index.html'),
 ('Apache JMeter - geração do dashboard','https://jmeter.apache.org/usermanual/generating-dashboard.html'),
 ('Node.js 20 - distribuição oficial','https://nodejs.org/download/release/latest-v20.x/'),
 ('MongoDB 7 - instalação no Windows por arquivo ZIP','https://www.mongodb.com/docs/v7.0/tutorial/install-mongodb-on-windows-zip/'),
 ('Playwright - ferramenta de verificação de interface','https://playwright.dev/'),
 ('axe-core - ferramenta de acessibilidade','https://github.com/dequelabs/axe-core'),
]
for n,(title,url) in enumerate(references,1):
    p(f'{n}. {title}')
    story.append(link(url,url))
head('2.5.2 Conclusão',3)
p('O MedAgenda não deve ser liberado para a clínica. Dos 117 casos, 80 passaram e 37 falharam. Os defeitos incluem login de conta desativada, acesso indevido a prontuários e consultas, conflitos de agenda e cálculos incorretos nos relatórios. Os 37 casos reprovados estão vinculados a 34 issues, com agrupamento das falhas equivalentes.')
p('Funcionaram a recusa de senha incorreta, a proteção sem token ou com token expirado, diversas restrições por perfil, validações de cadastro, a confirmação de consultas, a exigência de diagnóstico para finalizar e os conteúdos de comprovante, receita e atestado. O RNF03 foi atendido com 50 usuários; o stress mostrou degradação nos degraus mais altos e recuperação após retornar a 50 usuários.')
p('As dificuldades foram a configuração de virtualização necessária ao Docker, a preparação de dados para regras temporais e o controle da massa entre execuções. Os próximos passos são corrigir e retestar as issues, retestar os problemas de acessibilidade e mensagens de erro, completar os registros exploratórios e avaliar desempenho com maior volume de dados e recursos isolados. A análise do JMeter e as recomendações de otimização estão no capítulo 3.')

head('2.6 Lista de conferência dos testes funcionais',2)
table(['Item exigido','Situação'],[
    ['Plano com oito seções e mudanças justificadas','Incluído em 2.1.'],
    ['50 ou mais casos no modelo, com técnica','117 incluídos, todos com registro: 80 passaram e 37 falharam.'],
    ['Classes, limites, decisão e diagrama de estados','Incluídos em 2.2.1 a 2.2.4.'],
    ['Duas sessões exploratórias de 45 a 60 minutos','Registros em 2.3; 50 minutos aproximados por sessão informados. Horários das ações originais não registrados; verificações complementares têm seus próprios horários.'],
    ['Rastreabilidade com total e cobertura','41 linhas; 100% de associação a casos projetados.'],
    ['Referências com título e URL','Incluídas em 2.5.1.'],
    ['Conclusão, dificuldades e trabalhos futuros','Incluídos em 2.5.2, com limites da evidência.'],
],[255,245])

if docker_metrics_file.exists():
    from parte_jmeter import montar
    montar(story, ROOT, env, p, head, table, figure, PageBreak, load)
else:
    from parte_jmeter_local import montar_local
    montar_local(story, ROOT, env, p, head, table, figure, PageBreak, load, metrics, runs, EVID)

doc=Document(PDF_PATH)
doc.multiBuild(story)
(QA/'secoes.json').write_text(json.dumps(doc.locations,ensure_ascii=False,indent=2),encoding='utf-8')
(QA/'alturas-casos.json').write_text(json.dumps(case_heights,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps({'pdf':str(PDF_PATH),'paginas':doc.page,'casos':len(cases),'maxTableHeight':max(x['tableHeight'] for x in case_heights)},ensure_ascii=False))
