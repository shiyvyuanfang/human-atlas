export type Lang = 'zh' | 'en';
export type SystemId = 'skeletal'|'muscular'|'arterial'|'venous'|'nervous'|'digestive'|'respiratory'|'urinary'|'reproductive'|'lymphatic'|'endocrine'|'integumentary'|'connective'|'sensory'|'cardiac';
export interface SystemInfo {id:SystemId;name:string;nameEn:string;color:string;description:string;descriptionEn:string}
export const SYSTEMS:SystemInfo[] = [
 {id:'skeletal',name:'骨骼',nameEn:'Skeleton',color:'#e2d9ba',description:'骨骼构成身体的支撑框架，保护器官，并为肌肉提供附着点。骨组织内部还能储存矿物质并产生血细胞。',descriptionEn:'Bones form the supporting framework of the body, protect organs, and provide attachment points for muscles. Their internal tissue also stores minerals and produces blood cells.'},
 {id:'muscular',name:'肌肉',nameEn:'Muscles',color:'#a85b50',description:'骨骼肌通过牵拉其附着点产生运动。它们与肌腱一起移动关节、稳定姿势并产生热量。',descriptionEn:'Skeletal muscles generate movement by pulling on their attachments. Together with tendons, they move joints, stabilize posture, and produce heat.'},
 {id:'cardiac',name:'心脏',nameEn:'Heart',color:'#b96760',description:'心脏是一个拥有四个腔室的肌性血泵，其瓣膜引导血液向前流经肺循环和体循环。',descriptionEn:'The heart is a muscular pump with four chambers. Its valves direct blood forward through the pulmonary and systemic circuits.'},
 {id:'sensory',name:'感觉器官',nameEn:'Sensory organs',color:'#b0c8ce',description:'这些结构参与特殊感觉，包括视觉、听觉和平衡。其特化组织检测刺激，并与神经系统协同传递信息。',descriptionEn:'These structures contribute to special senses, including sight, hearing, and balance. Their specialized tissues detect stimuli and work with the nervous system to convey information.'},
 {id:'arterial',name:'动脉',nameEn:'Arteries',color:'#c05245',description:'心脏驱动血液在循环中流动。动脉将血液从心脏送往全身组织，或在肺循环中送往肺。',descriptionEn:'The heart drives blood through the circulation. Arteries carry blood away from the heart to supply tissues or, in the pulmonary circuit, to the lungs.'},
 {id:'venous',name:'静脉',nameEn:'Veins',color:'#527c9f',description:'静脉将血液送回心脏。浅、深静脉网从组织收集血液；肺静脉将含氧血从肺送回心脏。',descriptionEn:'Veins return blood toward the heart. Superficial and deep networks collect blood from the tissues; the pulmonary veins bring oxygenated blood back from the lungs.'},
 {id:'nervous',name:'神经系统',nameEn:'Nervous system',color:'#d8b565',description:'脑、脊髓和周围神经传导并处理信号，支持感觉、运动、协调以及机体功能的自动调节。',descriptionEn:'The brain, spinal cord, and peripheral nerves carry and process signals. They support sensation, movement, coordination, and automatic regulation of body functions.'},
 {id:'respiratory',name:'呼吸系统',nameEn:'Respiratory',color:'#b98991',description:'气道将空气导入肺，氧气和二氧化碳在空气与血液之间进行交换。呼吸依赖于呼吸肌产生的压力变化。',descriptionEn:'The airways conduct air to the lungs, where oxygen and carbon dioxide move between air and blood. Breathing depends on pressure changes produced by respiratory muscles.'},
 {id:'digestive',name:'消化系统',nameEn:'Digestive',color:'#b8916b',description:'消化道分解食物、吸收营养和水分，并将废物向后推送。附属器官提供胆汁和消化酶。',descriptionEn:'The digestive tract breaks down food, absorbs nutrients and water, and moves waste onward. Accessory organs contribute bile and digestive enzymes.'},
 {id:'urinary',name:'泌尿系统',nameEn:'Urinary',color:'#b47961',description:'肾脏过滤血液，调节水、电解质和酸碱平衡。尿液经输尿管到达膀胱，再经尿道排出。',descriptionEn:'The kidneys filter blood and regulate fluid, electrolyte, and acid-base balance. Urine travels through the ureters to the bladder and exits through the urethra.'},
 {id:'lymphatic',name:'淋巴系统',nameEn:'Lymphatic',color:'#879f7c',description:'淋巴管将多余的组织液送回循环。淋巴结和其他淋巴器官支持免疫监视与免疫应答。',descriptionEn:'Lymphatic vessels return excess tissue fluid to the circulation. Lymph nodes and other lymphoid organs support immune surveillance and responses.'},
 {id:'endocrine',name:'内分泌系统',nameEn:'Endocrine',color:'#c5a09a',description:'内分泌器官向血液中释放激素，以协调代谢、生长、应激反应和生殖等过程。',descriptionEn:'Endocrine organs release hormones into the blood to coordinate processes such as metabolism, growth, stress responses, and reproduction.'},
 {id:'reproductive',name:'生殖系统',nameEn:'Reproductive',color:'#bda098',description:'此处呈现的男性生殖结构参与精子的产生、成熟、运输以及性激素的生成。',descriptionEn:'The male reproductive structures represented here contribute to sperm production, maturation, transport, and the production of sex hormones.'},
 {id:'integumentary',name:'体表',nameEn:'Body surface',color:'#ba9b7d',description:'体表提供外部的解剖参照。体被系统形成保护屏障，并参与感觉和体温调节。',descriptionEn:'The body surface provides an outer anatomical reference. The integumentary system forms a protective barrier and contributes to sensation and temperature regulation.'},
 {id:'connective',name:'结缔组织',nameEn:'Connective tissue',color:'#aec3bb',description:'软骨、韧带和其他结缔组织起支持、连接和分隔结构的作用，包括稳定关节和分散机械负荷。',descriptionEn:'Cartilage, ligaments, and other connective tissues support, connect, and separate structures. Their roles include stabilizing joints and distributing mechanical loads.'},
];
export interface Part {id:string;name:string;conceptId:string;system:SystemId;chunk:number;positions:number;normals:number;indices:number;vertexCount:number;indexCount:number;bounds:[number[],number[]]}
export interface Concept {id:string;name:string;elements:string[]}
export interface Atlas {version:string;sex?:'male';source?:string;scope?:string;parts:Part[];concepts:Concept[];chunks:{url:string;bytes:number;gzip?:string;gzipBytes?:number}[];triangles:number}
export type View = 'three-quarter'|'front'|'back'|'side';
export interface SceneState {inspectorOpen?:boolean;explode:number;visible:SystemId[];selected:string[];isolate:boolean;view:View;rotate:boolean;reset:number}
export const DEFAULT_VISIBLE:SystemId[] = ['cardiac','sensory','skeletal','muscular','arterial','venous','nervous','respiratory','digestive','urinary','lymphatic','endocrine','reproductive','connective'];
export const EXPLANATIONS:Record<string,{zh:string;en:string}> = {
 'heart':{zh:'胸腔内的肌性血泵。其右侧将血液送往肺，左侧将血液送往体循环。',en:'A muscular pump in the chest. Its right side sends blood to the lungs; its left side sends blood through the systemic circulation.'},
 'liver':{zh:'位于膈下右侧的大型器官。它处理吸收的营养、产生胆汁，并合成血液中的多种蛋白质。',en:'A large organ beneath the right side of the diaphragm. It processes absorbed nutrients, produces bile, and synthesizes many proteins carried in the blood.'},
 'brain':{zh:'神经系统的中枢器官。其相互连接的区域支持感知、运动、记忆、语言和机体功能调节。',en:'The central organ of the nervous system. Its interconnected regions support perception, movement, memory, language, and the regulation of bodily functions.'},
 'stomach':{zh:'位于食管与小肠之间的肌性囊腔。它在食物进入十二指肠前储存并混合食物与胃酸、酶。',en:'A muscular chamber between the esophagus and small intestine. It stores and mixes food with acid and enzymes before releasing it into the duodenum.'},
 'spleen':{zh:'左上腹的淋巴器官。它过滤血液、清除衰老血细胞并参与免疫应答。',en:'A lymphoid organ in the upper left abdomen. It filters blood, removes aging blood cells, and participates in immune responses.'},
 'pancreas':{zh:'兼具消化与内分泌功能的腹部器官。它向小肠提供酶，并释放胰岛素、胰高血糖素等激素。',en:'An abdominal organ with digestive and endocrine roles. It supplies enzymes to the small intestine and releases hormones including insulin and glucagon.'},
 'urinary bladder':{zh:'盆腔内的肌性储尿囊，储存经输尿管来自肾脏的尿液。',en:'A muscular reservoir in the pelvis that stores urine arriving from the kidneys through the ureters.'},
 'trachea':{zh:'连接喉与支气管的主气道。其软骨支撑在呼吸时保持气道开放。',en:'The main airway connecting the larynx to the bronchi. Its cartilage supports keep the airway open during breathing.'},
 'diaphragm':{zh:'分隔胸腔与腹腔的宽阔肌肉。收缩时增大胸腔容积，帮助空气吸入肺。',en:'A broad muscle separating the chest and abdomen. When it contracts, it increases chest volume and helps draw air into the lungs.'},
};
export function explanation(name:string,system:SystemId,lang:Lang){const e=EXPLANATIONS[name.toLowerCase()];if(e)return lang==='zh'?e.zh:e.en;const s=SYSTEMS.find(x=>x.id===system);return s?(lang==='zh'?s.description:s.descriptionEn):'';}
export const NAMES_ZH:Record<string,string> = {
 'heart':'心脏','left atrium':'左心房','right atrium':'右心房','left ventricle':'左心室','right ventricle':'右心室',
 'aorta':'主动脉','artery':'动脉','vein':'静脉','coronary artery':'冠状动脉','pulmonary artery':'肺动脉','pulmonary vein':'肺静脉',
 'brain':'大脑','cerebrum':'大脑','cerebellum':'小脑','brainstem':'脑干','spinal cord':'脊髓','nerve':'神经',
 'trachea':'气管','bronchus':'支气管','lung':'肺','left lung':'左肺','right lung':'右肺','larynx':'喉','diaphragm':'膈肌',
 'esophagus':'食管','stomach':'胃','liver':'肝脏','gallbladder':'胆囊','pancreas':'胰腺',
 'small intestine':'小肠','duodenum':'十二指肠','jejunum':'空肠','ileum':'回肠','large intestine':'大肠','colon':'结肠','rectum':'直肠',
 'kidney':'肾','left kidney':'左肾','right kidney':'右肾','ureter':'输尿管','urinary bladder':'膀胱','bladder':'膀胱','urethra':'尿道',
 'spleen':'脾脏','lymph node':'淋巴结','thymus':'胸腺','tonsil':'扁桃体',
 'thyroid':'甲状腺','adrenal gland':'肾上腺','pituitary gland':'垂体','pituitary':'垂体','pancreatic islet':'胰岛',
 'testis':'睾丸','epididymis':'附睾','prostate':'前列腺','penis':'阴茎','seminal vesicle':'精囊',
 'eye':'眼','ear':'耳','skin':'皮肤','hair':'毛发','nail':'指甲',
 'skull':'颅骨','mandible':'下颌骨','clavicle':'锁骨','scapula':'肩胛骨','humerus':'肱骨','radius':'桡骨','ulna':'尺骨',
 'carpal bone':'腕骨','metacarpal bone':'掌骨','phalanx':'指骨','spine':'脊柱','vertebra':'椎骨','vertebral column':'脊柱',
 'rib':'肋骨','sternum':'胸骨','pelvis':'骨盆','ilium':'髂骨','ischium':'坐骨','pubis':'耻骨','sacrum':'骶骨','coccyx':'尾骨',
 'femur':'股骨','patella':'髌骨','tibia':'胫骨','fibula':'腓骨','tarsal bone':'跗骨','metatarsal bone':'跖骨',
 'joint':'关节','knee joint':'膝关节','hip joint':'髋关节','shoulder joint':'肩关节','elbow joint':'肘关节','cartilage':'软骨','ligament':'韧带','tendon':'肌腱',
 'trapezius':'斜方肌','deltoid':'三角肌','pectoralis major':'胸大肌','biceps brachii':'肱二头肌','triceps brachii':'肱三头肌',
 'rectus abdominis':'腹直肌','gluteus maximus':'臀大肌','quadriceps femoris':'股四头肌','rectus femoris':'股直肌',
 'hamstring':'腘绳肌','biceps femoris':'股二头肌','gastrocnemius':'腓肠肌','soleus':'比目鱼肌','sartorius':'缝匠肌',
 'external oblique':'腹外斜肌','internal oblique':'腹内斜肌','latissimus dorsi':'背阔肌','sternocleidomastoid':'胸锁乳突肌',
 'bone':'骨','muscle':'肌肉','cartilage tissue':'软骨组织','connective tissue':'结缔组织','adipose tissue':'脂肪组织',
 'superior vena cava':'上腔静脉','inferior vena cava':'下腔静脉','common carotid artery':'颈总动脉','jugular vein':'颈静脉',
 'brachial artery':'肱动脉','radial artery':'桡动脉','ulnar artery':'尺动脉','femoral artery':'股动脉','femoral vein':'股静脉',
 'vagus nerve':'迷走神经','sciatic nerve':'坐骨神经','femoral nerve':'股神经','median nerve':'正中神经','radial nerve':'桡神经','ulnar nerve':'尺神经',
 'thyroid cartilage':'甲状软骨','cricoid cartilage':'环状软骨','epiglottis':'会厌','vocal fold':'声带',
 'common bile duct':'胆总管','bile duct':'胆管','cystic duct':'胆囊管','hepatic duct':'肝管',
 'cornea':'角膜','iris':'虹膜','sclera':'巩膜','lens':'晶状体','retina':'视网膜','choroid':'脉络膜','vitreous body':'玻璃体',
 'lacrimal gland':'泪腺','lacrimal duct':'泪管','lacrimal sac':'泪囊','lacrimal canaliculus':'泪小管','nasolacrimal duct':'鼻泪管',
 'eyeball':'眼球','eyelid':'眼睑','optic nerve':'视神经','ophthalmic nerve':'眼神经','oculomotor nerve':'动眼神经',
 'trochlear nerve':'滑车神经','ciliary ganglion':'睫状神经节','ciliary nerve':'睫状神经','nasociliary nerve':'鼻睫神经',
 'frontal nerve':'额神经','lacrimal nerve':'泪腺神经','ethmoidal nerve':'筛神经','supra-orbital nerve':'眶上神经',
 'supratrochlear nerve':'滑车上神经','infratrochlear nerve':'滑车下神经','common tendinous ring':'总腱环',
 'lateral rectus':'外直肌','medial rectus':'内直肌','superior rectus':'上直肌','inferior rectus':'下直肌',
 'superior oblique':'上斜肌','inferior oblique':'下斜肌','levator palpebrae superioris':'上睑提肌',
 'lumbrical':'蚓状肌','plantar interosseous':'足底骨间肌','abductor hallucis':'拇展肌','adductor hallucis':'拇收肌',
 'flexor hallucis brevis':'拇短屈肌','flexor hallucis longus':'拇长屈肌','extensor hallucis brevis':'拇短伸肌',
 'extensor hallucis longus':'拇长伸肌','flexor digitorum brevis':'趾短屈肌','flexor digitorum longus':'趾长屈肌',
 'extensor digitorum longus':'趾长伸肌','abductor digiti minimi':'小趾展肌','flexor digiti minimi brevis':'小趾短屈肌',
 'opponens digiti minimi':'小趾对跖肌','flexor accessorius':'足底方肌','calcaneal tendon':'跟腱',
 'fibularis longus':'腓骨长肌','fibularis brevis':'腓骨短肌','fibularis tertius':'第三腓骨肌',
 'adductor brevis':'短收肌','adductor longus':'长收肌','adductor magnus':'大收肌','adductor minimus':'小收肌',
 'gluteus medius':'臀中肌','gluteus minimus':'臀小肌','gemellus inferior':'下孖肌','gemellus superior':'上孖肌',
 'interosseous membrane':'骨间膜','tibialis anterior':'胫骨前肌','tibialis posterior':'胫骨后肌','popliteus':'腘肌',
 'cerebral hemisphere':'大脑半球','frontal lobe':'额叶','temporal lobe':'颞叶','parietal lobe':'顶叶','occipital lobe':'枕叶',
 'limbic lobe':'边缘叶','forebrain':'前脑','hindbrain':'后脑','midbrain':'中脑','telencephalon':'端脑','diencephalon':'间脑',
 'hippocampus':'海马','cerebral cortex':'大脑皮层','prefrontal cortex':'前额叶皮层','archicortex':'古皮质',
 'myocardium':'心肌','atrium':'心房','ventricle':'心室','mitral valve':'二尖瓣','tricuspid valve':'三尖瓣',
 'aortic valve':'主动脉瓣','pulmonary valve':'肺动脉瓣','papillary muscle':'乳头肌','coronary sinus':'冠状窦','pericardium':'心包',
 'pulmonary artery':'肺动脉','pulmonary vein':'肺静脉','segmental artery':'段动脉','lobar artery':'叶动脉',
 'carotid artery':'颈动脉','subclavian artery':'锁骨下动脉','hepatic artery':'肝动脉','iliac artery':'髂动脉',
 'thyrocervical artery':'甲状颈干','costocervical artery':'肋颈干','bronchial tree':'支气管树','biliary tree':'胆道树',
 'gastrointestinal tract':'胃肠道','respiratory tract':'呼吸道','pancreaticobiliary system':'胰胆系统',
 'tooth':'牙','incisor tooth':'切牙','canine tooth':'尖牙','premolar tooth':'前磨牙','molar tooth':'磨牙','gingiva':'牙龈',
 'thumb':'拇指','index finger':'食指','middle finger':'中指','ring finger':'无名指','little finger':'小指',
 'big toe':'拇趾','second toe':'第二趾','third toe':'第三趾','fourth toe':'第四趾','little toe':'小趾',
 'hand proper':'手','foot proper':'足','cervical vertebrae':'颈椎','thoracic vertebrae':'胸椎','lumbar vertebrae':'腰椎',
 'axial skeleton':'中轴骨','appendicular skeleton':'附肢骨','integument':'体被','integumentary system':'体被系统',
 'body proper':'本体','wall of abdomen':'腹壁','chest wall':'胸壁','thoracic wall':'胸壁','mediastinum':'纵隔',
 'frontal bone':'额骨','parietal bone':'顶骨','temporal bone':'颞骨','occipital bone':'枕骨','ethmoid bone':'筛骨',
 'sphenoid bone':'蝶骨','maxilla':'上颌骨','nasal bone':'鼻骨','zygomatic bone':'颧骨','hyoid bone':'舌骨',
 'pectoralis minor':'胸小肌','serratus anterior':'前锯肌','rhomboid':'菱形肌','quadratus lumborum':'腰方肌','psoas major':'腰大肌',
 'iliacus':'髂肌','obturator':'闭孔肌','piriformis':'梨状肌','tensor fasciae latae':'阔筋膜张肌',
 'vastus lateralis':'股外侧肌','vastus medialis':'股内侧肌','vastus intermedius':'股中间肌',
 'ethmoidal nerve':'筛神经','frontal nerve':'额神经','lacrimal nerve':'泪腺神经','nasociliary nerve':'鼻睫神经',
 'ciliary ganglion':'睫状神经节','ciliary nerve':'睫状神经','ophthalmic nerve':'眼神经','optic nerve':'视神经',
 'oculomotor nerve':'动眼神经','trochlear nerve':'滑车神经','infratrochlear nerve':'滑车下神经','supratrochlear nerve':'滑车上神经',
 'supra-orbital nerve':'眶上神经','trigeminal nerve':'三叉神经','facial nerve':'面神经','vestibulocochlear nerve':'前庭蜗神经',
 'glossopharyngeal nerve':'舌咽神经','hypoglossal nerve':'舌下神经','accessory nerve':'副神经','abducens nerve':'展神经','olfactory nerve':'嗅神经',
 'phrenic nerve':'膈神经','intercostal nerve':'肋间神经','axillary nerve':'腋神经','musculocutaneous nerve':'肌皮神经',
 'obturator nerve':'闭孔神经','tibial nerve':'胫神经','common fibular nerve':'腓总神经','sural nerve':'腓肠神经',
 'long ciliary nerve':'睫状长神经','short ciliary nerve':'睫状短神经','communicating branch':'交通支','nerve':'神经','ganglion':'神经节','plexus':'丛',
 'coronary artery':'冠状动脉','segmental artery':'段动脉','lobar artery':'叶动脉','basal segmental artery':'基底段动脉',
 'hepatic artery':'肝动脉','middle cerebral artery':'大脑中动脉','cerebral artery':'大脑动脉','plantar artery':'足底动脉',
 'subclavian artery':'锁骨下动脉','axillary artery':'腋动脉','brachial artery':'肱动脉','popliteal artery':'腘动脉',
 'tibial artery':'胫动脉','peroneal artery':'腓动脉','splenic artery':'脾动脉','gastric artery':'胃动脉',
 'mesenteric artery':'肠系膜动脉','renal artery':'肾动脉','thyrocervical artery':'甲状颈干','costocervical artery':'肋颈干',
 'segmental hepatic artery':'肝段动脉','descending branch':'降支','ascending branch':'升支','diagonal branch':'对角支',
 'anterior descending branch':'前降支','circumflex branch':'旋支','marginal branch':'缘支','conus branch':'动脉圆锥支',
 'artery':'动脉','vein':'静脉','vessel':'血管','branch':'支','trunk':'干','root':'根','segment':'段','lobe':'叶',
 'suspensory ligament':'悬韧带','check ligament':'节制韧带','collateral ligament':'副韧带','cruciate ligament':'交叉韧带',
 'patellar ligament':'髌韧带','inguinal ligament':'腹股沟韧带','falciform ligament':'镰状韧带','synovial membrane':'滑膜',
 'fascia':'筋膜','aponeurosis':'腱膜','origin':'起点','insertion':'止点','membrane':'膜','capsule':'囊','septum':'隔',
 'forearm':'前臂','arm':'臂','leg':'小腿','thigh':'大腿','neck':'颈','chest':'胸','abdomen':'腹','back':'背','face':'面','orbit':'眶','jaw':'颌','foot':'足','hand':'手','shoulder':'肩','hip':'髋','knee':'膝','elbow':'肘','wrist':'腕','ankle':'踝',
};
const ORD:Record<string,string>={'first':'第一','second':'第二','third':'第三','fourth':'第四'};
const QUAL:Record<string,string>={'superior':'上','inferior':'下','upper':'上','lower':'下','middle':'中','anterior':'前','posterior':'后','medial':'内侧','lateral':'外侧','internal':'内','external':'外','deep':'深','superficial':'浅','common':'总','proper':'固有','ascending':'升','descending':'降'};
const ADJ:Record<string,string>={'thyrocervical':'甲状颈','costocervical':'肋颈','coronary':'冠状','segmental':'段','lobar':'叶','basal':'基底','cerebral':'大脑','plantar':'足底','hepatic':'肝','splenic':'脾','gastric':'胃','mesenteric':'肠系膜','renal':'肾','pulmonary':'肺','carotid':'颈','subclavian':'锁骨下','axillary':'腋','brachial':'肱','popliteal':'腘','tibial':'胫','peroneal':'腓','radial':'桡','ulnar':'尺','femoral':'股','ethmoidal':'筛','frontal':'额','lacrimal':'泪腺','nasociliary':'鼻睫','ciliary':'睫状','ophthalmic':'眼','optic':'视','oculomotor':'动眼','trochlear':'滑车','infratrochlear':'滑车下','supratrochlear':'滑车上','supra-orbital':'眶上','trigeminal':'三叉','facial':'面','glossopharyngeal':'舌咽','hypoglossal':'舌下','accessory':'副','abducens':'展','olfactory':'嗅','phrenic':'膈','intercostal':'肋间','musculocutaneous':'肌皮','obturator':'闭孔','sural':'腓肠','fibular':'腓','descending':'降','ascending':'升','diagonal':'对角','circumflex':'旋','marginal':'缘','conus':'动脉圆锥','long':'长','short':'短','communicating':'交通','palmar':'掌','dorsal':'背','volar':'掌','plantar':'足底','clavicular':'锁骨','sternal':'胸骨','costal':'肋','acromial':'肩峰','coracoid':'喙突','vertebral':'椎','humeral':'肱','patellar':'髌','pubic':'耻骨','ischial':'坐骨','iliac':'髂','suspensory':'悬','check':'节制','collateral':'副','cruciate':'交叉','interosseous':'骨间','synovial':'滑','inguinal':'腹股沟','falciform':'镰状','transverse':'横','oblique':'斜','rectus':'直'};
const SUF:Record<string,string>={'artery':'动脉','nerve':'神经','vein':'静脉','trunk':'干','ganglion':'神经节','plexus':'丛','vessel':'血管','ligament':'韧带','membrane':'膜','fascia':'筋膜','tendon':'肌腱','aponeurosis':'腱膜','capsule':'囊','septum':'隔','valve':'瓣','duct':'管','gland':'腺','cartilage':'软骨'};
const PART:Record<string,string>={'part':'部','head':'头','origin':'起点','insertion':'止点','attachment':'附着部','portion':'部','belly':'腹','slip':'束'};
export function nameZh(name:string):string{
 const n=(name||'').trim();if(!n)return '';
 const k=n.toLowerCase();if(NAMES_ZH[k])return NAMES_ZH[k];
 const lr=k.match(/^(left|right)\s+(.+)$/);if(lr){const b=nameZh(lr[2]);if(b)return (lr[1]==='left'?'左':'右')+b;}
 const od=k.match(/^(first|second|third|fourth)\s+(.+)$/);if(od&&ORD[od[1]]){const b=nameZh(od[2]);if(b)return ORD[od[1]]+b;}
 const q=k.match(/^(superior|inferior|upper|lower|middle|anterior|posterior|medial|lateral|internal|external|deep|superficial|common|proper|ascending|descending)\s+(.+)$/);if(q&&QUAL[q[1]]){const b=nameZh(q[2]);if(b)return QUAL[q[1]]+b;}
 const suf=k.match(/^(.+)\s+(artery|nerve|vein|trunk|ganglion|plexus|vessel|ligament|membrane|fascia|tendon|aponeurosis|capsule|septum|valve|duct|gland|cartilage)$/);if(suf&&ADJ[suf[1]])return ADJ[suf[1]]+SUF[suf[2]];
 const pt=k.match(/^(.+)\s+(part|head|origin|insertion|attachment|portion|belly|slip)$/);if(pt&&ADJ[pt[1]])return ADJ[pt[1]]+PART[pt[2]];
 const br=k.match(/^branch\s+of\s+(.+)$/);if(br){const b=nameZh(br[1]);if(b)return b+'支';}
 const tr=k.match(/^trunk\s+of\s+(.+)$/);if(tr){const b=nameZh(tr[1]);if(b)return b+'干';}
 const rt=k.match(/^root\s+of\s+(.+)$/);if(rt){const b=nameZh(rt[1]);if(b)return b+'根';}
 const oflr=k.match(/^(.+)\s+of\s+(left|right)\s+(.+)$/);if(oflr){const b=nameZh(oflr[3]);const r=nameZh(oflr[1]);if(b&&r)return (oflr[2]==='left'?'左':'右')+b+r;}
 const xof=k.match(/^(.+)\s+of\s+(.+)$/);if(xof){const b=nameZh(xof[2]);const r=nameZh(xof[1]);if(b&&r)return b+r;}
 return '';
}
