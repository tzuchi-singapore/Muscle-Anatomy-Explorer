// id | label | everyday name | depth(1 surface..4 deep) | segments | regex
export const RAW=`
uptrap|Upper trapezius|Neck-shoulder muscle|1|TDCU|^Ascending_part_of_trapezius
lotrap|Middle & lower trapezius|Shoulder-blade stabiliser|1|TC|^(Transverse|Descending)_part_of_trapezius
rhomb|Rhomboids|Between the shoulder blades|2|TC|^Rhomboid
levscap|Levator scapulae|Side-of-neck lifter|2|TC|^Levator_scapulae
scm|Sternocleidomastoid|Front neck strap muscle|1|TDC|^Sternocleidomastoid
scal|Scalenes|Deep side-neck muscles|3|T|^Scalenus
dnf|Deep neck flexors|Chin-tuck muscles|4|TD|^(Longus_colli|Longus_capitis|Rectus_anterior_capitis|Rectus_lateralis_capitis)
subocc|Suboccipitals|Base-of-skull muscles|4|TD|^(Obliquus_(inferior|superior)_capitis|Rectus_posterior)
neckext|Neck extensors|Back-of-neck muscles|3|TD|^(Semispinalis_c|Splenius|Spinalis_c|Longissimus_c|Iliocostalis_colli|Multifidus_colli|Interspinales_colli)
hyoid|Hyoid & throat muscles|Swallowing muscles|3|TD|^(Sternohyoid|Sternothyroid|Thyrohyoid|Omohyoid|.*digastric_muscle|Stylohyoid|Mylohyoid|Geniohyoid|Hyoglossus|.*pharyngeal_constrictor)
deltant|Anterior deltoid|Front shoulder|1|CU|^Clavicular_part_of_deltoid
deltmid|Middle deltoid|Side shoulder|1|CU|^Acromial_part_of_deltoid
deltpost|Posterior deltoid|Rear shoulder|1|CU|^Scapular_spinal_part_of_deltoid
cuff|Rotator cuff|Shoulder joint stabilisers|3|CU|^(Supraspinatus|Infraspinatus|Subscapularis|Teres_minor)
pecmaj|Pectoralis major|Chest|1|TCU|(Clavicular_head|Sternocostal_head|Abdominal_part)_of_pectoralis
pecmin|Pectoralis minor|Deep chest|2|TC|^(Pectoralis_minor|Subclavius)
serratus|Serratus anterior|Boxer's muscle|2|TC|^Serratus_anterior
lats|Latissimus dorsi & teres major|Broad back muscle|1|TPCU|^(Latissimus|Teres_major)
biceps|Biceps & brachialis|Front of upper arm|1|CUF|^(Long_head_of_biceps_b|Short_head_of_biceps_b|Brachialis|Coracobrachialis_m)
triceps|Triceps|Back of upper arm|1|CUF|(head_of_triceps|^Anconeus)
faflex|Forearm flexors|Grip muscles|1|UFHG|^(Flexor_carpi|Palmaris_longus|.*flexor_carpi_ulnaris|.*flexor_digitorum_superficialis|Flexor_digitorum_profundus|Flexor_pollicis_longus|.*pronator_teres|Pronator_quadratus)
faext|Forearm extensors|Wrist-lifting muscles|1|UFHG|^(Extensor_carpi|.*extensor_carpi_ulnaris|Extensor_digiti|Extensor_digitorum[lr]|Extensor_indicis|Extensor_pollicis|Abductor_pollicis_longus|Brachioradialis|Supinator)
hand|Hand intrinsics|Finger & thumb muscles|2|FHG|(_of_hand|pollicis_brevis|Opponens_pollicis|adductor_pollicis|Palmar_interossei)
erthor|Thoracic erector spinae|Upper-back straighteners|3|T|^(Longissimus_thoracis|Iliocostalis_thoracis|Spinalis_thoracis|Semispinalis_thoracis)
erlum|Lumbar erector spinae|Lower-back straighteners|3|TP|^Iliocostalis_lumborum
multif|Multifidus & rotatores|Deep spine stabilisers|4|TP|^(Multifidus_(lum|tho)|Rotatores|Interspinales_(lum|tho)|.*intertransversarii_lumborum|Levatores)
ql|Quadratus lumborum|Deep side-of-waist|3|TP|^Quadratus_lumborum
serpost|Serratus posterior|Breathing helpers|2|T|^Serratus_posterior
interc|Intercostals|Rib muscles|4|T|(intercostal_muscles|^Transversus_thoracis)
diaph|Diaphragm|Main breathing muscle|4|T|^Diaphragm[lr]?$
rectab|Rectus abdominis|Six-pack|1|TP|^(Rectus_abdominis|Pyramidalis)
obliq|Obliques|Side waist|1|TP|^(External|Internal)_abdominal_oblique
tra|Transversus abdominis|Deep corset|3|TP|^Transversus_abdominis
pelvic|Pelvic floor|Bladder & bowel support|4|P|^(Coccygeus|Iliococcygeus|Pubococcygeus|Pubo-analis)
iliopsoas|Iliopsoas|Hip flexors|3|TPL|^(Psoas_major|Iliacus_m)
glmax|Gluteus maximus|Main buttock|1|PL|^Gluteus_maximus
glmed|Gluteus medius & minimus|Side hip|2|PL|^Gluteus_m(ed|in)
tfl|Tensor fasciae latae & IT band|Outer hip strap|1|PLS|^(Tensor_fasciae|Iliotibial_tract)
piri|Piriformis & deep rotators|Deep buttock|3|PL|^(Piriformis_m|Obturator|.*gemellus|Quadratus_femoris)
quadrf|Rectus femoris|Front thigh (kicker)|1|PLS|^Rectus_femoris
vasti|Vastus group|Front thigh|1|LS|^Vastus
sart|Sartorius & gracilis|Inner thigh straps|1|PLS|^(Sartorius_m|Gracilis)
hams|Hamstrings|Back of thigh|1|PLS|^(Semi(membranosus|tendinosus)_m|.*head_of_biceps_femoris)
adduct|Adductors|Inner thigh|2|PL|(^Adductor_(brevis|longus|magnus)|Adductor_minimus|^Pectineus)
gastroc|Gastrocnemius|Calf|1|LSO|(head_of_gastrocnemius|^Plantaris_m|^Calcaneal_tendon)
soleus|Soleus|Deep calf|2|SO|^Soleus
tibant|Tibialis anterior & toe lifters|Shin|1|SOE|^(Tibialis_anterior_m|Extensor_(digitorum|hallucis)_longus|Fibularis_tertius|Tendon_of_extensor_digitorum)
tibpost|Tibialis posterior & toe flexors|Arch support|3|LSOE|^(Tibialis_posterior_m|Flexor_(digitorum|hallucis)_longus|Popliteus)
fibul|Fibularis muscles|Outer shin|1|SO|^Fibularis_(longus|brevis)
foot|Foot intrinsics|Sole & arch muscles|2|OE|(_of_foot|^Abductor_hallucis|adductor_hallucis|flexor_hallucis_brevis|^Extensor_(digitorum|hallucis)_brevis|^Flexor_digitorum_brevis|^Quadratus_plantae|^Plantar_(inteross|aponeur))
jaw|Jaw muscles|Chewing muscles|1|D|(masseter|^Temporalis|pterygoid)
face|Facial muscles|Expression muscles|1|D|(^Bucinator|Corrugator|Depressor|Frontalis|Occipitalis|Levator_(anguli|labii|naso)|Mentalis|Nasalis|orbicularis_oculi|^Orbicularis_oris|Procerus|Risorius|Zygomaticus|^Epicranial)
`;
export const GROUPS=RAW.trim().split('\n').map(l=>{const [id,label,lay,d,segs,...r]=l.split('|');return{id,label,lay,depth:+d,segs,re:new RegExp(r.join('|').replace(/^\^\(/,'^\\(?('))}});
