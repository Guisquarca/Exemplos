import json, re, unicodedata
from pathlib import Path

root = Path(__file__).resolve().parent.parent
source = json.loads((root / 'public/data/exercises-source.json').read_text())

names = {
 'Barbell_Bench_Press_-_Medium_Grip': 'Supino reto com barra',
 'Barbell_Incline_Bench_Press_-_Medium_Grip': 'Supino inclinado com barra',
 'Barbell_Decline_Bench_Press': 'Supino declinado com barra',
 'Dumbbell_Bench_Press': 'Supino reto com halteres',
 'Incline_Dumbbell_Press': 'Supino inclinado com halteres',
 'Dumbbell_Flyes': 'Crucifixo com halteres',
 'Incline_Dumbbell_Flyes': 'Crucifixo inclinado com halteres',
 'Cable_Crossover': 'Crossover no cabo',
 'Pushups': 'Flexão de braço',
 'Push-Ups_-_Close_Triceps_Position': 'Flexão fechada para tríceps',
 'Dips_-_Chest_Version': 'Paralelas para peitoral',
 'Dips_-_Triceps_Version': 'Paralelas para tríceps',
 'Barbell_Squat': 'Agachamento com barra',
 'Barbell_Full_Squat': 'Agachamento livre com barra',
 'Front_Barbell_Squat': 'Agachamento frontal com barra',
 'Hack_Squat': 'Agachamento hack',
 'Leg_Press': 'Leg press',
 'Leg_Extensions': 'Cadeira extensora',
 'Lying_Leg_Curls': 'Mesa flexora deitado',
 'Seated_Leg_Curl': 'Mesa flexora sentado',
 'Standing_Leg_Curl': 'Flexora em pé',
 'Romanian_Deadlift': 'Levantamento terra romeno',
 'Barbell_Deadlift': 'Levantamento terra com barra',
 'Stiff-Legged_Barbell_Deadlift': 'Stiff com barra',
 'Barbell_Hip_Thrust': 'Elevação pélvica com barra',
 'Hip_Thrust': 'Elevação pélvica',
 'Glute_Bridge': 'Ponte de glúteos',
 'Walking_Lunge': 'Afundo caminhando',
 'Dumbbell_Lunges': 'Afundo com halteres',
 'Barbell_Lunge': 'Afundo com barra',
 'Standing_Calf_Raises': 'Elevação de panturrilha em pé',
 'Seated_Calf_Raise': 'Elevação de panturrilha sentado',
 'Calf_Press_On_The_Leg_Press_Machine': 'Panturrilha no leg press',
 'Pullups': 'Barra fixa',
 'Chin-Up': 'Barra fixa pegada supinada',
 'Wide-Grip_Lat_Pulldown': 'Puxada frontal pegada aberta',
 'Close-Grip_Front_Lat_Pulldown': 'Puxada frontal pegada fechada',
 'Seated_Cable_Rows': 'Remada sentada no cabo',
 'Bent_Over_Barbell_Row': 'Remada curvada com barra',
 'One-Arm_Dumbbell_Row': 'Remada unilateral com halter',
 'T-Bar_Row_with_Handle': 'Remada cavalinho',
 'Dumbbell_Shoulder_Press': 'Desenvolvimento com halteres',
 'Seated_Barbell_Military_Press': 'Desenvolvimento militar sentado',
 'Standing_Military_Press': 'Desenvolvimento militar em pé',
 'Side_Lateral_Raise': 'Elevação lateral',
 'Front_Dumbbell_Raise': 'Elevação frontal com halteres',
 'Reverse_Flyes': 'Crucifixo inverso',
 'Face_Pull': 'Face pull',
 'Barbell_Curl': 'Rosca direta com barra',
 'Dumbbell_Bicep_Curl': 'Rosca bíceps com halteres',
 'Hammer_Curls': 'Rosca martelo',
 'Preacher_Curl': 'Rosca Scott',
 'Concentration_Curls': 'Rosca concentração',
 'Cable_Triceps_Pushdown': 'Tríceps na polia',
 'Triceps_Pushdown': 'Tríceps na polia',
 'Triceps_Pushdown_-_Rope_Attachment': 'Tríceps na corda',
 'Lying_Triceps_Press': 'Tríceps testa',
 'Dumbbell_Tricep_Extension': 'Extensão de tríceps com halter',
 'Crunches': 'Abdominal crunch',
 'Cable_Crunch': 'Abdominal na polia',
 'Plank': 'Prancha',
 'Hanging_Leg_Raise': 'Elevação de pernas na barra',
 'Ab_Roller': 'Roda abdominal',
 'Russian_Twist': 'Torção russa',
 'Mountain_Climbers': 'Escalador',
 'Burpee': 'Burpee',
 'Jumping_Jacks': 'Polichinelo',
 'Kettlebell_Swing': 'Swing com kettlebell',
 'Goblet_Squat': 'Agachamento goblet',
 'Farmer_s_Walk': 'Caminhada do fazendeiro',
 'Cable_Rope_Overhead_Triceps_Extension': 'Extensão de tríceps com corda acima da cabeça',
 'Cable_One_Arm_Tricep_Extension': 'Extensão unilateral de tríceps no cabo',
 'Seated_Dumbbell_Press': 'Desenvolvimento sentado com halteres',
 'Seated_Dumbbell_Shoulder_Press': 'Desenvolvimento sentado com halteres',
 'Dumbbell_One-Arm_Shoulder_Press': 'Desenvolvimento unilateral com halter',
 'Lateral_Raise_-_With_Bands': 'Elevação lateral com elástico',
 'Seated_Cable_Shoulder_Press': 'Desenvolvimento no cabo sentado',
 'Smith_Machine_Bench_Press': 'Supino reto no Smith',
 'Smith_Machine_Incline_Bench_Press': 'Supino inclinado no Smith',
 'Machine_Chest_Press': 'Supino na máquina',
 'Pec_Deck_Fly': 'Peck deck',
 'Butterfly': 'Peck deck',
 'Dumbbell_Floor_Press': 'Supino no chão com halteres',
 'Cable_Chest_Press': 'Supino no cabo',
 'Cable_Fly': 'Crucifixo no cabo',
 'Low_Cable_Crossover': 'Crossover baixo',
 'High_Cable_Crossover': 'Crossover alto',
 'Barbell_Row': 'Remada com barra',
 'Dumbbell_Row': 'Remada com halteres',
 'Machine_Row': 'Remada na máquina',
 'Cable_Rear_Delt_Fly': 'Crucifixo inverso no cabo',
 'Dumbbell_Rear_Delt_Raise': 'Elevação posterior com halteres',
 'Dumbbell_Shrug': 'Encolhimento com halteres',
 'Barbell_Shrug': 'Encolhimento com barra',
 'Cable_Shrug': 'Encolhimento no cabo',
 'Wrist_Curl': 'Flexão de punho',
 'Reverse_Wrist_Curl': 'Flexão reversa de punho',
 'Calf_Raise': 'Elevação de panturrilha',
 'Seated_Leg_Press': 'Leg press sentado',
 'Sled_Leg_Press': 'Leg press 45°',
 'Dumbbell_Squat': 'Agachamento com halteres',
 'Goblet_Squat': 'Agachamento goblet',
 'Kettlebell_Squat': 'Agachamento com kettlebell',
 'Bulgarian_Split_Squat': 'Agachamento búlgaro',
 'Step-up': 'Subida no banco',
 'Step_Ups': 'Subida no banco',
 'Box_Jump': 'Salto na caixa',
 'Jump_Squat': 'Agachamento com salto',
 'Hip_Abduction': 'Abdução de quadril',
 'Hip_Adduction': 'Adução de quadril',
 'Standing_Hip_Abduction': 'Abdução de quadril em pé',
 'Seated_Hip_Abduction': 'Abdução de quadril sentado',
 'Side_Plank': 'Prancha lateral',
 'Hanging_Knee_Raise': 'Elevação de joelhos na barra',
 'Leg_Raise': 'Elevação de pernas',
 'Sit-Up': 'Abdominal sit-up',
 'V-Up': 'Abdominal V-up',
 'Bicycle_Crunch': 'Abdominal bicicleta',
 'Dead_Bug': 'Dead bug',
 'Bird_Dog': 'Bird dog',
 'Superman': 'Superman',
 'Back_Extension': 'Extensão lombar',
 'Hyperextension': 'Hiperextensão lombar',
 'Good_Morning': 'Good morning',
 'Neck_Curl': 'Flexão cervical',
 'Neck_Extension': 'Extensão cervical',
}

phrases = [
 ('push-up','flexão'),('push up','flexão'),('pushups','flexão'),('pull-up','barra fixa'),('pull up','barra fixa'),('pullups','barra fixa'),('chin-up','barra fixa supinada'),('chin up','barra fixa supinada'),
 ('bench press','supino'),('chest press','supino'),('shoulder press','desenvolvimento'),('military press','desenvolvimento militar'),('overhead press','desenvolvimento'),('triceps pushdown','tríceps na polia'),('tricep pushdown','tríceps na polia'),('triceps extension','extensão de tríceps'),('tricep extension','extensão de tríceps'),('triceps press','tríceps testa'),('tricep press','tríceps testa'),('bicep curl','rosca bíceps'),('biceps curl','rosca bíceps'),('hammer curl','rosca martelo'),('preacher curl','rosca Scott'),('concentration curl','rosca concentração'),('reverse curl','rosca inversa'),('wrist curl','flexão de punho'),('leg curl','flexão de pernas'),('leg extension','extensão de pernas'),('leg press','leg press'),('calf raise','elevação de panturrilha'),('calf press','panturrilha'),('hip thrust','elevação pélvica'),('glute bridge','ponte de glúteos'),('hip abduction','abdução de quadril'),('hip adduction','adução de quadril'),('lat pulldown','puxada frontal'),('pulldown','puxada'),('pull down','puxada'),('cable row','remada no cabo'),('bent over row','remada curvada'),('bent-over row','remada curvada'),('one arm row','remada unilateral'),('one-arm row','remada unilateral'),('t-bar row','remada cavalinho'),('deadlift','levantamento terra'),('dead lift','levantamento terra'),('romanian','romeno'),('stiff legged','stiff'),('stiff-legged','stiff'),('lateral raise','elevação lateral'),('side lateral raise','elevação lateral'),('front raise','elevação frontal'),('rear delt','deltoide posterior'),('reverse fly','crucifixo inverso'),('reverse flye','crucifixo inverso'),('flye','crucifixo'),('fly','crucifixo'),('face pull','face pull'),('shrug','encolhimento'),('squat','agachamento'),('lunge','afundo'),('step up','subida no banco'),('step-up','subida no banco'),('crunch','abdominal'),('sit-up','abdominal'),('sit up','abdominal'),('leg raise','elevação de pernas'),('knee raise','elevação de joelhos'),('plank','prancha'),('twist','torção'),('jump','salto'),('walk','caminhada'),('carry','caminhada'),('row','remada'),('curl','rosca'),('press','press'),('raise','elevação'),('extension','extensão'),('stretch','alongamento'),('rotation','rotação'),('rollout','rolamento'),('roller','roda'),('bridge','ponte'),('kickback','coice'),('kick back','coice'),('dips','paralelas'),('dip','paralelas'),('pull','puxada'),('push','empurrar'),('hold','isometria'),('swing','swing'),('clean','arremesso'),('snatch','arranco'),('jerk','arremesso'),('thruster','thruster'),('burpee','burpee'),('mountain climber','escalador'),('jumping jack','polichinelo'),('skater','patinador'),('side bend','flexão lateral'),('back extension','extensão lombar'),('hyperextension','hiperextensão'),('good morning','good morning'),('farmer','fazendeiro'),('one arm','unilateral'),('one-arm','unilateral'),('two arm','bilateral'),('two-arm','bilateral'),('single arm','unilateral'),('single-arm','unilateral'),('single leg','unilateral'),('single-leg','unilateral'),('alternating','alternado'),('alternate','alternado'),('incline','inclinado'),('decline','declinado'),('flat','reto'),('seated','sentado'),('standing','em pé'),('lying','deitado'),('kneeling','ajoelhado'),('bent over','curvado'),('bent-over','curvado'),('wide grip','pegada aberta'),('wide-grip','pegada aberta'),('close grip','pegada fechada'),('close-grip','pegada fechada'),('neutral grip','pegada neutra'),('underhand','supinada'),('overhand','pronada'),('reverse grip','pegada invertida'),('medium grip','pegada média'),('narrow grip','pegada fechada'),('overhead','acima da cabeça'),('behind the neck','por trás da nuca'),('behind neck','por trás da nuca'),('front','frontal'),('rear','posterior'),('back','costas'),('side','lateral'),('lower','baixo'),('upper','alto'),('high','alto'),('low','baixo'),('cross body','cruzado'),('cross-body','cruzado'),('cable','no cabo'),('barbell','com barra'),('dumbbell','com halteres'),('kettlebell','com kettlebell'),('machine','na máquina'),('smith machine','no Smith'),('band','com elástico'),('bands','com elástico'),('bodyweight','peso corporal'),('body only','peso corporal'),('exercise ball','bola suíça'),('medicine ball','bola medicinal'),('foam roll','rolo de espuma'),('rope','corda'),('v-bar','barra V'),('v bar','barra V'),('ez bar','barra W'),('e-z bar','barra W'),('e-z curl bar','barra W'),('straight bar','barra reta'),('handle','pegador'),('palms','palmas'),('supinated','supinado'),('pronated','pronado'),('isometric','isométrico'),('tempo','tempo'),('paused','com pausa'),('pause','pausa'),('explosive','explosivo'),('power','potência'),('speed','velocidade'),('weighted','com carga'),('assisted','assistido'),('resistance','resistência'),('static','estático'),('dynamic','dinâmico'),('walking','caminhando'),('step','passo'),('floor','chão'),('wall','parede'),('bench','banco'),('chair','cadeira'),('box','caixa'),('bar','barra'),('plate','anilha'),('ball','bola'),('rope','corda'),('chest','peitoral'),('back','costas'),('shoulder','ombros'),('biceps','bíceps'),('triceps','tríceps'),('forearm','antebraço'),('forearms','antebraços'),('quadriceps','quadríceps'),('hamstring','posterior'),('hamstrings','posterior'),('glute','glúteos'),('glutes','glúteos'),('calf','panturrilha'),('calves','panturrilhas'),('abdominal','abdominal'),('abdominals','abdômen'),('abs','abdômen'),('core','core'),('neck','pescoço'),('trap','trapézio'),('traps','trapézio'),('lats','dorsais'),('lat','dorsal'),('hip','quadril'),('hips','quadril'),('thigh','coxa'),('thighs','coxas'),('ankle','tornozelo'),('wrist','punho'),('arm','braço'),('arms','braços'),('leg','perna'),('legs','pernas'),('knee','joelho'),('knees','joelhos'),('elbow','cotovelo'),('elbows','cotovelos'),('head','cabeça'),('feet','pés'),('foot','pé'),('hand','mão'),('hands','mãos'),('body','corpo'),('with','com'),('and','e'),('on','em'),('in','em'),('to','para'),('from','de'),('of','de'),('the',''),('a',''),('an',''),('version','versão'),('position','posição'),('grip','pegada'),('attachment','acessório'),('using','usando'),('between','entre'),('against','contra'),('up','acima'),('down','abaixo'),('forward','frente'),('backward','atrás'),('out','para fora'),('inward','para dentro'),('outward','para fora'),('external','externo'),('internal','interno'),('rotation','rotação'),('flexion','flexão'),('abduction','abdução'),('adduction','adução'),('upright','vertical'),('vertical','vertical'),('horizontal','horizontal'),('diagonal','diagonal'),('prone','prono'),('supine','supino'),('cross','cruzado'),('twisting','com torção'),('around','ao redor'),('over','sobre'),('under','sob'),('through','através'),('off','fora'),('double','duplo'),('single','único'),('both','ambos'),('each','cada'),('opposite','oposto'),('same','mesmo'),('split','dividido'),('staggered','alternado'),('wide','aberto'),('narrow','fechado'),('close','fechado'),('medium','médio'),('neutral','neutro'),('reverse','reverso'),('alternated','alternado'),('slow','lento'),('fast','rápido'),('controlled','controlado'),('partial','parcial'),('full','completo'),('deep','profundo'),('light','leve'),('heavy','pesado'),('negative','negativo'),('eccentric','excêntrico'),('concentric','concêntrico'),('isolation','isolamento'),('compound','composto'),('stability','estabilidade'),('balance','equilíbrio'),('mobility','mobilidade'),('activation','ativação'),('warm-up','aquecimento'),('warm up','aquecimento'),('cool-down','desaquecimento'),('recovery','recuperação'),('stretching','alongamento'),('plyometric','pliométrico'),('explosive','explosivo'),('jumping','salto'),('running','corrida'),('jogging','trote'),('walking','caminhada'),('cycling','ciclismo'),('biking','bicicleta'),('rowing','remo'),('swimming','natação'),('climbing','escalada'),('jump rope','pular corda'),('rope jump','pular corda'),('jumping rope','pular corda'),('battle rope','corda naval'),('battle ropes','corda naval'),('sled','trenó'),('push sled','empurrar trenó'),('tire','pneu'),('tire flip','virar pneu'),('sledgehammer','marreta'),('medicine','medicinal'),('sandbag','saco de areia'),('trap bar','barra hexagonal'),('hex bar','barra hexagonal'),('landmine','landmine'),('crossover','crossover'),('pec deck','peck deck'),('butterfly','peck deck'),('cable crossover','crossover no cabo'),('lat pull','puxada'),('lat pull-down','puxada frontal'),('pullover','pullover'),('pull-over','pullover'),('pull over','pullover'),('dip machine','paralelas na máquina'),('pushdown','empurrar na polia'),('push down','empurrar na polia'),('kickback','coice'),('kick-back','coice'),('kick back','coice'),('scaption','escapção'),('scapular','escapular'),('retraction','retração'),('protraction','protração'),('depression','depressão'),('elevation','elevação'),('adductor','adutor'),('abductor','abdutor'),('adductors','adutores'),('abductors','abdutores'),('inner','interno'),('outer','externo'),('inner thigh','parte interna da coxa'),('outer thigh','parte externa da coxa'),('hip flexor','flexor do quadril'),('hip flexors','flexores do quadril'),('psoas','psoas'),('iliopsoas','iliopsoas'),('gluteus','glúteo'),('quadricep','quadríceps'),('hamstring','posterior'),('calf','panturrilha'),('soleus','sóleo'),('gastrocnemius','gastrocnêmio'),('achilles','aquiles'),('tendon','tendão'),('tibialis','tibial'),('shin','canela'),('ankle','tornozelo'),('toe','dedo do pé'),('toes','dedos do pé'),('heel','calcanhar'),('heel raise','elevação de calcanhar'),('toe raise','elevação dos dedos do pé'),('toe touch','toque nos pés'),('touch','toque'),('reach','alcance'),('overhead reach','alcance acima da cabeça'),('reach and','alcance e'),('shoulder','ombro'),('shoulders','ombros'),('upper back','parte superior das costas'),('lower back','lombar'),('middle back','costas médias'),('spine','coluna'),('spinal','espinal'),('thoracic','torácico'),('lumbar','lombar'),('cervical','cervical'),('neck','pescoço'),('head','cabeça'),('face','rosto'),('jaw','mandíbula'),('chin','queixo'),('chest','peitoral'),('pec','peitoral'),('pecs','peitorais'),('sternum','esterno'),('rib','costela'),('ribs','costelas'),('oblique','oblíquo'),('obliques','oblíquos'),('ab','abdominal'),('abs','abdômen'),('core','core'),('waist','cintura'),('belly','abdômen'),('stomach','estômago'),('groin','virilha'),('pelvis','pelve'),('pelvic','pélvico'),('sacrum','sacro'),('sacral','sacral'),('tailbone','cóccix'),('coccyx','cóccix'),('femur','fêmur'),('tibia','tíbia'),('fibula','fíbula'),('patella','patela'),('knee','joelho'),('knees','joelhos'),('elbow','cotovelo'),('elbows','cotovelos'),('wrist','punho'),('wrists','punhos'),('hand','mão'),('hands','mãos'),('finger','dedo'),('fingers','dedos'),('thumb','polegar'),('grip','pegada'),('squeeze','aperto'),('pinch','pinça'),('hang','suspensão'),('hanging','suspenso'),('dead hang','suspensão passiva'),('farmer walk','caminhada do fazendeiro'),('farmers walk','caminhada do fazendeiro'),('farmer’s walk','caminhada do fazendeiro'),('suitcase','mala'),('waiter','garçom'),('overhead carry','caminhada acima da cabeça'),('bear crawl','caminhada do urso'),('crab walk','caminhada do caranguejo'),('duck walk','caminhada do pato'),('lunging','afundo'),('sprinting','sprint'),('sprint','sprint'),('running','corrida'),('run','corrida'),('jog','trote'),('jogging','trote'),('walk','caminhada'),('walking','caminhada'),('march','marcha'),('marching','marcha'),('step','passo'),('steps','passos'),('climb','subida'),('climbing','escalada'),('stairs','escadas'),('stair','escada'),('hill','ladeira'),('incline','inclinado'),('decline','declinado'),('flat','reto'),('level','nível'),('ground','chão'),('floor','chão'),('mat','colchonete'),('bench','banco'),('chair','cadeira'),('box','caixa'),('platform','plataforma'),('rack','rack'),('smith','Smith'),('cable','cabo'),('pulley','polia'),('machine','máquina'),('lever','alavanca'),('plate loaded','com anilhas'),('plate-loaded','com anilhas'),('weight','peso'),('weights','pesos'),('dumbbell','haltere'),('dumbbells','halteres'),('barbell','barra'),('kettlebell','kettlebell'),('kettlebells','kettlebells'),('band','elástico'),('bands','elásticos'),('resistance band','elástico de resistência'),('resistance bands','elásticos de resistência'),('loop','loop'),('mini band','mini band'),('mini-band','mini band'),('tube','tubo'),('rope','corda'),('strap','alça'),('straps','alças'),('handle','pegador'),('handles','pegadores'),('bar','barra'),('bars','barras'),('beam','barra'),('pole','poste'),('stick','bastão'),('rod','haste'),('chain','corrente'),('chains','correntes'),('suspension','suspensão'),('trx','TRX'),('rings','argolas'),('ring','argola'),('gymnastic','ginástica'),('gymnastics','ginástica'),('calisthenics','calistenia'),('bodyweight','peso corporal'),('body weight','peso corporal'),('body only','peso corporal'),('no equipment','sem equipamento'),('equipment','equipamento'),('assisted','assistido'),('unassisted','sem assistência'),('partner','parceiro'),('partners','parceiros'),('manual','manual'),('resistance','resistência'),('isometric','isométrico'),('isometrics','isometria'),('static','estático'),('dynamic','dinâmico'),('tempo','tempo'),('slow','lento'),('fast','rápido'),('explosive','explosivo'),('power','potência'),('strength','força'),('endurance','resistência'),('conditioning','condicionamento'),('mobility','mobilidade'),('flexibility','flexibilidade'),('balance','equilíbrio'),('stability','estabilidade'),('coordination','coordenação'),('agility','agilidade'),('speed','velocidade'),('reaction','reação'),('plyometrics','pliometria'),('plyometric','pliométrico'),('cardio','cardio'),('aerobic','aeróbico'),('anaerobic','anaeróbico'),('interval','intervalo'),('intervals','intervalos'),('hiit','HIIT'),('tabata','Tabata'),('circuit','circuito'),('superset','supersérie'),('drop set','série descendente'),('drop-set','série descendente'),('rest pause','rest pause'),('rest-pause','rest pause'),('cluster','cluster'),('myo','myo'),('warmup','aquecimento'),('warm-up','aquecimento'),('warm up','aquecimento'),('cooldown','desaquecimento'),('cool-down','desaquecimento'),('cool down','desaquecimento'),('recovery','recuperação'),('rehab','reabilitação'),('rehabilitation','reabilitação'),('prehab','prevenção'),('activation','ativação'),('release','liberação'),('foam','espuma'),('roller','rolo'),('roll','rolar'),('rolling','rolamento'),('massage','massagem'),('self','auto'),('myofascial','miofascial'),('stretch','alongamento'),('stretching','alongamento'),('mobility','mobilidade'),('flex','flexão'),('flexion','flexão'),('extension','extensão'),('rotation','rotação'),('rotations','rotações'),('twist','torção'),('twisting','torção'),('turn','virada'),('turning','virada'),('bend','flexão'),('bending','flexão'),('lean','inclinação'),('leaning','inclinação'),('tilt','inclinação'),('tilting','inclinação'),('lift','elevação'),('lifting','elevação'),('raise','elevação'),('raises','elevações'),('lower','abaixar'),('lowering','descida'),('press','press'),('presses','press'),('push','empurrar'),('pushing','empurrar'),('pull','puxar'),('pulling','puxar'),('row','remada'),('rows','remadas'),('curl','rosca'),('curls','roscas'),('fly','crucifixo'),('flye','crucifixo'),('flyes','crucifixo'),('flys','crucifixo'),('squeeze','aperto'),('squeezing','aperto'),('hold','isometria'),('holds','isometrias'),('hold','segurar'),('carry','caminhada'),('carries','caminhadas'),('walk','caminhada'),('walks','caminhadas'),('march','marcha'),('marches','marchas'),('step','passo'),('steps','passos'),('jump','salto'),('jumps','saltos'),('hop','salto'),('hops','saltos'),('bound','salto'),('bounds','saltos'),('leap','salto'),('leaps','saltos'),('skip','pular'),('skipping','pular'),('bounce','quicar'),('bouncing','quicar'),('swing','swing'),('swings','swings'),('slam','arremesso'),('slams','arremessos'),('throw','arremesso'),('throws','arremessos'),('toss','lançamento'),('tosses','lançamentos'),('catch','pegar'),('catches','pegar'),('roll','rolar'),('rolls','rolamentos'),('crawl','rastejar'),('crawling','rastejar'),('climb','subir'),('climbs','subidas'),('climbing','escalada'),('hang','suspensão'),('hanging','suspenso'),('suspend','suspender'),('suspended','suspenso'),('support','apoio'),('supported','apoiado'),('unsupported','sem apoio'),('assisted','assistido'),('unassisted','sem assistência'),('body','corpo'),('bodyweight','peso corporal'),('weight','peso'),('weights','pesos'),('load','carga'),('loaded','com carga'),('unloaded','sem carga'),('heavy','pesado'),('light','leve'),('moderate','moderado'),('max','máximo'),('maximum','máximo'),('minimum','mínimo'),('submaximal','submáximo'),('explosive','explosivo'),('controlled','controlado'),('slow','lento'),('fast','rápido'),('paused','com pausa'),('pause','pausa'),('tempo','tempo'),('eccentric','excêntrico'),('concentric','concêntrico'),('isometric','isométrico'),('partial','parcial'),('full','completo'),('deep','profundo'),('shallow','raso'),('short','curto'),('long','longo'),('wide','aberto'),('narrow','fechado'),('close','fechado'),('medium','médio'),('neutral','neutro'),('reverse','reverso'),('alternating','alternado'),('alternate','alternado'),('alternated','alternado'),('opposite','oposto'),('same','mesmo'),('single','único'),('double','duplo'),('both','ambos'),('each','cada'),('all','todo'),('one','um'),('two','dois'),('three','três'),('four','quatro'),('five','cinco'),('six','seis'),('seven','sete'),('eight','oito'),('nine','nove'),('ten','dez'),('first','primeiro'),('second','segundo'),('third','terceiro'),('fourth','quarto'),('fifth','quinto'),('left','esquerdo'),('right','direito'),('front','frontal'),('rear','posterior'),('back','costas'),('side','lateral'),('top','topo'),('bottom','base'),('upper','superior'),('lower','inferior'),('middle','médio'),('inner','interno'),('outer','externo'),('inside','interno'),('outside','externo'),('inward','para dentro'),('outward','para fora'),('forward','frente'),('backward','atrás'),('up','acima'),('down','abaixo'),('over','sobre'),('under','sob'),('through','através'),('around','ao redor'),('across','através'),('between','entre'),('against','contra'),('with','com'),('without','sem'),('and','e'),('or','ou'),('to','para'),('from','de'),('of','de'),('in','em'),('on','em'),('at','em'),('by','por'),('for','para'),('the',''),('a',''),('an',''),('version','versão'),('position','posição'),('grip','pegada'),('stance','posição'),('posture','postura'),('form','forma'),('technique','técnica'),('style','estilo'),('method','método'),('variation','variação'),('variant','variante'),('alternative','alternativa'),('option','opção'),('basic','básico'),('advanced','avançado'),('beginner','iniciante'),('intermediate','intermediário'),('expert','avançado'),('classic','clássico'),('traditional','tradicional'),('standard','padrão'),('modified','modificado'),('assisted','assistido'),('supported','apoiado'),('unsupported','sem apoio'),('seated','sentado'),('standing','em pé'),('lying','deitado'),('kneeling','ajoelhado'),('prone','prono'),('supine','supino'),('bent','curvado'),('straight','reto'),('upright','vertical'),('inclined','inclinado'),('declined','declinado'),('flat','reto'),('horizontal','horizontal'),('vertical','vertical'),('diagonal','diagonal'),('cross','cruzado'),('crossed','cruzado'),('cross-body','cruzado'),('cross body','cruzado'),('cross-over','crossover'),('crossover','crossover'),('behind','atrás'),('neck','nuca'),('head','cabeça'),('overhead','acima da cabeça'),('over head','acima da cabeça'),('behind the neck','por trás da nuca'),('behind neck','por trás da nuca'),('behind-the-neck','por trás da nuca'),('behind the head','por trás da cabeça'),('behind head','por trás da cabeça'),('to chest','ao peito'),('to head','à cabeça'),('to shoulder','ao ombro'),('to waist','à cintura'),('to hip','ao quadril'),('to knee','ao joelho'),('to ankle','ao tornozelo'),('to floor','ao chão'),('to ceiling','ao teto'),('to side','ao lado'),('to front','à frente'),('to back','atrás'),('from floor','do chão'),('from bench','do banco'),('from blocks','dos blocos'),('from deficit','do déficit'),('from pins','dos pinos'),('from rack','do rack'),('from hang','da suspensão'),('from knees','dos joelhos'),('from standing','de pé'),('from seated','sentado'),('from lying','deitado'),('from prone','prono'),('from supine','supino'),('from kneeling','ajoelhado'),('from side','de lado'),('from front','de frente'),('from back','de costas'),('from overhead','de cima'),('from bottom','de baixo'),('from top','de cima'),('from start','do início'),('from end','do fim'),('from center','do centro'),('from centre','do centro'),('from left','da esquerda'),('from right','da direita'),('from inside','de dentro'),('from outside','de fora'),('from above','de cima'),('from below','de baixo'),('from behind','de trás'),('from front','de frente'),('from side','de lado'),('from back','de costas'),('from floor','do chão'),('from ground','do chão'),('from wall','da parede'),('from bench','do banco'),('from box','da caixa'),('from chair','da cadeira'),('from platform','da plataforma'),('from rack','do rack'),('from bar','da barra'),('from cable','do cabo'),('from machine','da máquina'),('from dumbbell','do haltere'),('from barbell','da barra'),('from kettlebell','do kettlebell'),('from band','do elástico'),('from bodyweight','do peso corporal'),('from body weight','do peso corporal'),('from body only','do peso corporal'),('from resistance','da resistência'),('from weight','do peso'),('from load','da carga'),('from position','da posição'),('from stance','da posição'),('from posture','da postura'),('from form','da forma'),('from technique','da técnica'),('from style','do estilo'),('from method','do método'),('from variation','da variação'),('from variant','da variante'),('from alternative','da alternativa'),('from option','da opção'),('from basic','do básico'),('from advanced','do avançado'),('from beginner','do iniciante'),('from intermediate','do intermediário'),('from expert','do avançado'),('from classic','do clássico'),('from traditional','do tradicional'),('from standard','do padrão'),('from modified','do modificado'),('from assisted','do assistido'),('from supported','do apoiado'),('from unsupported','do sem apoio'),('from seated','do sentado'),('from standing','do em pé'),('from lying','do deitado'),('from kneeling','do ajoelhado'),('from prone','do prono'),('from supine','do supino'),('from bent','do curvado'),('from straight','do reto'),('from upright','do vertical'),('from inclined','do inclinado'),('from declined','do declinado'),('from flat','do reto'),('from horizontal','do horizontal'),('from vertical','do vertical'),('from diagonal','do diagonal'),('from cross','do cruzado'),('from crossed','do cruzado'),('from cross-body','do cruzado'),('from cross body','do cruzado'),('from cross-over','do crossover'),('from crossover','do crossover'),('from behind','de trás'),('from neck','da nuca'),('from head','da cabeça'),('from overhead','de cima'),('from over head','de cima'),('from behind the neck','de trás da nuca'),('from behind neck','de trás da nuca'),('from behind-the-neck','de trás da nuca'),('from behind the head','de trás da cabeça'),('from behind head','de trás da cabeça'),
]
# Longest phrases first; preserve English tokens when there is no reliable translation.
unique = {}
for en, pt in phrases:
    if pt and en not in unique:
        unique[en] = pt
patterns = [(re.compile(r'(?<![a-z])' + re.escape(en) + r'(?![a-z])'), pt) for en, pt in sorted(unique.items(), key=lambda x: len(x[0]), reverse=True)]

def translate(name):
    text = name.lower().replace('_', ' ').replace('  ', ' ')
    text = re.sub(r'\s*-\s*', ' - ', text)
    for pattern, pt in patterns:
        text = pattern.sub(pt, text)
    text = re.sub(r'\s+', ' ', text).replace(' - ', ' — ').strip(' -—')
    return text[:1].upper() + text[1:] if text else name

muscle_labels = {'abdominals':'Abdômen','abductors':'Abdutores','adductors':'Adutores','biceps':'Bíceps','calves':'Panturrilhas','chest':'Peitoral','forearms':'Antebraços','glutes':'Glúteos','hamstrings':'Posterior de coxa','lats':'Dorsais','lower back':'Lombar','middle back':'Costas médias','neck':'Pescoço','quadriceps':'Quadríceps','shoulders':'Ombros','traps':'Trapézio','triceps':'Tríceps'}
equipment_labels = {'bands':'Elástico','barbell':'Barra','body only':'Peso corporal','cable':'Cabo','dumbbell':'Halteres','e-z curl bar':'Barra W','exercise ball':'Bola suíça','foam roll':'Rolo de espuma','kettlebells':'Kettlebell','machine':'Máquina','medicine ball':'Bola medicinal','other':'Outro'}
level_labels = {'beginner':'Iniciante','intermediate':'Intermediário','expert':'Avançado'}

result = []
for item in source:
    name = names.get(item['id']) or translate(item['name'])
    primary = item.get('primaryMuscles') or []
    secondary = item.get('secondaryMuscles') or []
    result.append({
        'id': item['id'], 'name': name, 'nameEn': item['name'],
        'primaryMuscles': primary, 'secondaryMuscles': secondary,
        'muscleLabels': [muscle_labels.get(m,m) for m in primary],
        'equipment': item.get('equipment') or 'other', 'equipmentLabel': equipment_labels.get(item.get('equipment'),'Outro'),
        'level': item.get('level') or 'beginner', 'levelLabel': level_labels.get(item.get('level'),'Iniciante'),
        'mechanic': item.get('mechanic'), 'category': item.get('category') or 'strength',
        'instructions': item.get('instructions') or [],
        'search': ' '.join([name,item['name'],*primary,*secondary,item.get('equipment') or '',* [muscle_labels.get(m,m) for m in primary]]).lower(),
    })
(root / 'public/data/exercises.json').write_text(json.dumps(result,ensure_ascii=False,separators=(',',':')))
print(f'{len(result)} exercícios preparados.')
