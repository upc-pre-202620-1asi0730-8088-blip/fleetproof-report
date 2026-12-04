from pathlib import Path
import subprocess, json, os
R=Path(__file__).resolve().parents[1];D=R/'docs/diagrams'
jar=Path(os.environ['PLANTUML_JAR'])
files=[]
for path in sorted(D.glob('*.mmd')):
 lines=path.read_text().splitlines()
 if not lines[0].startswith('C4'):continue
 include={'C4Context':'C4_Context','C4Container':'C4_Container','C4Component':'C4_Component'}[lines[0]]
 out=['@startuml','!include <C4/'+include+'>','LAYOUT_TOP_DOWN()','skinparam dpi 140','skinparam defaultFontName Arial','skinparam wrapWidth 220']+lines[1:]+['@enduml']
 dest=path.with_suffix('.puml');dest.write_text('\n'.join(out)+'\n');files.append(str(dest))
if (D/'domain-overview.puml').exists():files.append(str(D/'domain-overview.puml'))
for fmt in ['svg','png']:
 subprocess.run(['java','-Djava.awt.headless=true','-jar',str(jar),'-charset','UTF-8','-t'+fmt,'-o','../assets/diagrams-current',*files],check=True)
verification=R/'docs/assets/diagrams-current/verification.json'
checks=json.loads(verification.read_text())
for filename in files:
 name=Path(filename).stem
 entry=next((x for x in checks if x['name']==name),None)
 if entry is None:entry={'name':name,'status':'ok'};checks.append(entry)
 entry['renderer']='PlantUML';entry['primary_source']='docs/diagrams/'+name+'.puml'
verification.write_text(json.dumps(checks,ensure_ascii=False,indent=2))
print('PlantUML: '+str(len(files))+' diagramas, PNG y SVG')
