/* =====================================================================
   AIRBUBESS — Prototype front-end autonome (démo)
   ===================================================================== */

/* ---------------------- DONNÉES : LOCALISATION SÉNÉGAL ---------------------- */
const REGIONS = {
  "Dakar": { villes: {
    "Dakar": ["Almadies","Plateau","Parcelles Assainies","Ouakam","Yoff","Sacré-Cœur","Liberté 6","Mermoz","Fann","Point E","Médina","Ngor","Grand Yoff","Sicap Liberté","HLM","Grand Dakar"],
    "Pikine": ["Pikine Nord","Pikine Sud","Guinaw Rail","Thiaroye","Yeumbeul","Dalifort"],
    "Guédiawaye": ["Golf Sud","Sam Notaire","Wakhinane","Médina Gounass","Ndiarème Limamoulaye"],
    "Rufisque": ["Rufisque Centre","Bargny","Sangalkam","Diamniadio","Sébikotane"],
    "Keur Massar": ["Keur Massar Nord","Keur Massar Sud","Jaxaay","Malika","Yeumbeul Nord"]
  }},
  "Thiès": { villes: {
    "Thiès": ["Thiès Nord","Thiès Sud","Randoulène","Grand Standing","Cité Lamy"],
    "Mbour": ["Mbour Centre","Grand Mbour","Téfess","Médine"],
    "Tivaouane": ["Tivaouane Centre","Pire","Mékhé"],
    "Saly": ["Saly Portudal","Saly Joseph","Saly Niakh Niakhal","Saly Carrefour"],
    "Somone": ["Somone Centre","Lagune","Ngaparou"]
  }},
  "Diourbel": { villes: {
    "Diourbel": ["Escale","Ndoulo","Thierno Kandji","Champ de Course"],
    "Touba": ["Darou Khoudoss","Ndamatou","Guédé","Dianatou","Khaïra"],
    "Mbacké": ["Mbacké Centre","Escale","Gawane"],
    "Bambey": ["Bambey Centre","Ngoye","Escale"]
  }},
  "Saint-Louis": { villes: {
    "Saint-Louis": ["Sor","Ndar Toute","Guet Ndar","Léona","Île Saint-Louis","Hydrobase"],
    "Dagana": ["Dagana Centre","Escale","Ndiawar"],
    "Podor": ["Podor Centre","Escale","Ndioum"],
    "Richard-Toll": ["Richard-Toll Centre","Khouma","Gae","Ndiaw"]
  }},
  "Kaolack": { villes: {
    "Kaolack": ["Léona","Médina Mbaba","Escale","Kasnack","Sara Ndiougary"],
    "Guinguinéo": ["Guinguinéo Centre","Escale","Mbadakhoune"],
    "Nioro du Rip": ["Nioro Centre","Escale","Wack Ngouna"]
  }},
  "Ziguinchor": { villes: {
    "Ziguinchor": ["Boucotte","Lyndiane","Escale","Kandé","Tilène","Néma"],
    "Bignona": ["Bignona Centre","Escale","Thionck Essyl"],
    "Oussouye": ["Oussouye Centre","Cap Skirring","Mlomp"]
  }},
  "Louga": { villes: {
    "Louga": ["Artillerie","Montagne","Santhiaba","Keur Serigne Louga","Escale"],
    "Kébémer": ["Kébémer Centre","Escale","Guéoul"],
    "Linguère": ["Linguère Centre","Dahra","Escale"]
  }},
  "Fatick": { villes: {
    "Fatick": ["Escale","Ndiaye-Ndiaye","Darel","Médina"],
    "Foundiougne": ["Foundiougne Centre","Passy","Sokone"],
    "Gossas": ["Gossas Centre","Colobane","Escale"]
  }},
  "Kolda": { villes: {
    "Kolda": ["Sikilo","Escale","Doumassou","Saré Kémo"],
    "Vélingara": ["Vélingara Centre","Escale","Diaobé"],
    "Médina Yoro Foulah": ["Médina Yoro Foulah Centre","Pata","Niaming"]
  }},
  "Matam": { villes: {
    "Matam": ["Escale","Ourossogui","Diamel","Tantadji"],
    "Kanel": ["Kanel Centre","Semmé","Waoundé"],
    "Ranérou": ["Ranérou Centre","Lougré Thioly","Vélingara Ferlo"]
  }},
  "Tambacounda": { villes: {
    "Tambacounda": ["Abattoir","Dépôt","Pont","Quinzambougou","Escale"],
    "Bakel": ["Bakel Centre","Escale","Diawara"],
    "Goudiry": ["Goudiry Centre","Kidira","Escale"],
    "Koumpentoum": ["Koumpentoum Centre","Malem Niani","Kouthiaba"]
  }},
  "Kaffrine": { villes: {
    "Kaffrine": ["Escale","Diamaguène","Kaffrine 2","Médina"],
    "Birkelane": ["Birkelane Centre","Mabo","Escale"],
    "Koungheul": ["Koungheul Centre","Escale","Ida Mouride"],
    "Malem-Hodar": ["Malem-Hodar Centre","Darou Minam","Sagna"]
  }},
  "Kédougou": { villes: {
    "Kédougou": ["Dandé Mayo","Dimboli","Escale","Thiabécaré"],
    "Salémata": ["Salémata Centre","Dakatéli","Kévoye"],
    "Saraya": ["Saraya Centre","Sabodala","Missirah Sirimana"]
  }},
  "Sédhiou": { villes: {
    "Sédhiou": ["Escale","Jules","Morikounda","Doumassou"],
    "Bounkiling": ["Bounkiling Centre","Diaroumé","Tankon"],
    "Goudomp": ["Goudomp Centre","Samine","Tanaff"]
  }}
};

/* ---------------------- DONNÉES : CATÉGORIES ---------------------- */
const MATERIEL_PRO_FIELDS = [
  {name:'marque',label:'Marque',type:'text'},
  {name:'modele',label:'Modèle / Référence',type:'text'},
  {name:'anneeFabrication',label:'Année de fabrication (optionnel)',type:'number'},
  {name:'alimentation',label:'Alimentation / Énergie',type:'select',options:['Électrique','Diesel','Essence','Manuel','Autre']},
  {name:'optionsGaranties',label:'Options / Garanties',type:'checkboxes',options:['Garantie incluse','Facture avec TVA','Livraison / Installation possible',"Prêt à l'emploi"]}
];

const FINANCE_ASSURANCE_FIELDS = [
  {name:'organisme',label:"Nom de l'organisme / Cabinet",type:'text',required:true,placeholder:'Ex : Cabinet Baobab Finance, NSIA Assurances...'},
  {name:'typeService',label:'Type de service',type:'select',options:['Courtage en crédit','Assurance','Expertise comptable','Conseil','Autre']},
  {name:'publicConcerne',label:'Public concerné',type:'select',options:['Particuliers','Entreprises & Professionnels','Les deux']},
  {name:'optionsFinance',label:'Options',type:'checkboxes',options:['Organisme agréé','Étude de dossier gratuite','Accompagnement en ligne']}
];

const HOTELS_RESTOS_FIELDS = [
  {name:'etablissement',label:"Nom de l'établissement",type:'text',placeholder:'Ex : Hôtel Teranga, Restaurant Chez Fatou...'},
  {name:'cuisineStanding',label:'Type de cuisine / Standing (optionnel)',type:'text',placeholder:'Ex : Sénégalaise, Internationale, 3 étoiles...'},
  {name:'optionsServices',label:'Options & Services',type:'checkboxes',options:['Wi-Fi gratuit','Climatisation','Piscine','Parking','Livraison à domicile','Réservation WhatsApp']}
];

const ANIMAUX_FIELDS = [
  {name:'espece',label:'Espèce',type:'text',placeholder:'Ex : Mouton, Chien, Chat, Volaille...'},
  {name:'quantite',label:'Quantité',type:'number',placeholder:'Ex : 1'},
  {name:'race',label:'Race',type:'text',placeholder:'Ex : Ladoum, Bali-bali, Touabire, Berger allemand...'},
  {name:'agePoids',label:'Âge / Poids estimé',type:'text',placeholder:'Ex : 18 mois, 45 kg'},
  {name:'optionsAnimaux',label:'Options',type:'checkboxes',options:['Vacciné','Vermifugé','Idéal Tabaski / Cérémonie']}
];

const CATEGORIES = [
  { id:'vehicules', name:'Véhicules', icon:'🚗', subs:[
    { id:'voitures', name:'Voitures', fields:[
      {name:'marque',label:'Marque',type:'text'},{name:'modele',label:'Modèle',type:'text'},
      {name:'annee',label:'Année',type:'number'},{name:'kilometrage',label:'Kilométrage (km)',type:'number'},
      {name:'carburant',label:'Carburant',type:'select',options:['Essence','Diesel','Hybride','Électrique']},
      {name:'boite',label:'Boîte de vitesse',type:'select',options:['Manuelle','Automatique']},
      {name:'origine',label:'Origine / Dédouanement',type:'select',options:['Dédouanée / Mutée','Non dédouanée','Venante']},
      {name:'climatisation',label:'Climatisation',type:'select',options:['Climatisée','Non climatisée']},
      {name:'equipements',label:'Équipements & Options',type:'checkboxes',options:['Caméra de recul','Toit ouvrant','Intérieur cuir','Jantes alliage','Bluetooth / Écran tactile']}]},
    { id:'motos', name:'Motos & Scooters', fields:[
      {name:'marque',label:'Marque',type:'text'},{name:'annee',label:'Année',type:'number'},
      {name:'kilometrage',label:'Kilométrage (km)',type:'number'},
      {name:'carburant',label:'Carburant',type:'select',options:['Essence','Diesel','Hybride','Électrique']},
      {name:'boite',label:'Boîte de vitesse',type:'select',options:['Manuelle','Automatique']},
      {name:'cylindree',label:'Cylindrée (cc)',type:'number'}]},
    { id:'utilitaires-camions', name:'Utilitaires & Camions', fields:[
      {name:'marque',label:'Marque',type:'text'},{name:'annee',label:'Année',type:'number'},
      {name:'kilometrage',label:'Kilométrage (km)',type:'number'},
      {name:'carburant',label:'Carburant',type:'select',options:['Essence','Diesel','Hybride','Électrique']},
      {name:'boite',label:'Boîte de vitesse',type:'select',options:['Manuelle','Automatique']}]},
    { id:'pieces-detachees', name:'Pièces détachées', fields:[
      {name:'marque',label:'Marque',type:'text'},{name:'type',label:'Type de pièce',type:'text'}]},
    { id:'equipements-auto', name:'Équipements & Accessoires auto', fields:[
      {name:'marque',label:'Marque',type:'text'},{name:'type',label:"Type d'équipement",type:'text'}]},
    { id:'location-vehicules', name:'Location de véhicules', fields:[
      {name:'marque',label:'Marque',type:'text'},{name:'prixJour',label:'Prix par jour (FCFA)',type:'number'}]}
  ]},
  { id:'immobilier', name:'Immobilier', icon:'🏠', subs:[
    { id:'appartements', name:'Appartements', fields:[
      {name:'superficie',label:'Surface (m²)',type:'number'},{name:'pieces',label:'Nombre de pièces',type:'number'},
      {name:'chambres',label:'Chambres',type:'number'},{name:'sallesBain',label:'Salles de bain',type:'number'},
      {name:'etage',label:'Étage',type:'text'},
      {name:'meuble',label:'Meublé',type:'select',options:['Oui','Non']},
      {name:'equipementsImmo',label:'Équipements',type:'checkboxes',options:['Climatisation','Groupe électrogène',"Réservoir d'eau",'Gardiennage 24h/24','Parking']}]},
    { id:'maisons-villas', name:'Maisons & Villas', fields:[
      {name:'superficie',label:'Surface (m²)',type:'number'},{name:'pieces',label:'Nombre de pièces',type:'number'},
      {name:'chambres',label:'Chambres',type:'number'},{name:'sallesBain',label:'Salles de bain',type:'number'},
      {name:'meuble',label:'Meublé',type:'select',options:['Oui','Non']},
      {name:'equipementsImmo',label:'Équipements',type:'checkboxes',options:['Climatisation','Groupe électrogène',"Réservoir d'eau",'Gardiennage 24h/24','Parking']}]},
    { id:'terrains', name:'Terrains', fields:[
      {name:'superficie',label:'Surface (m²)',type:'number'},
      {name:'titre',label:'Titre foncier',type:'select',options:['Titre foncier','Bail','Délibération','Autre']}]},
    { id:'bureaux-commerces', name:'Bureaux & Commerces', fields:[
      {name:'superficie',label:'Surface (m²)',type:'number'},{name:'pieces',label:'Nombre de pièces',type:'number'},
      {name:'equipementsImmo',label:'Équipements',type:'checkboxes',options:['Climatisation','Groupe électrogène',"Réservoir d'eau",'Gardiennage 24h/24','Parking']}]},
    { id:'locations-meublees', name:'Locations meublées', fields:[
      {name:'superficie',label:'Surface (m²)',type:'number'},{name:'pieces',label:'Nombre de pièces',type:'number'},
      {name:'chambres',label:'Chambres',type:'number'},{name:'sallesBain',label:'Salles de bain',type:'number'},
      {name:'loyerMensuel',label:'Loyer mensuel (FCFA)',type:'number'},
      {name:'equipementsImmo',label:'Équipements',type:'checkboxes',options:['Climatisation','Groupe électrogène',"Réservoir d'eau",'Gardiennage 24h/24','Parking']}]},
    { id:'colocation', name:'Colocation', fields:[
      {name:'superficie',label:'Surface (m²)',type:'number'},{name:'chambres',label:'Chambres',type:'number'},
      {name:'sallesBain',label:'Salles de bain',type:'number'},{name:'loyerMensuel',label:'Loyer mensuel (FCFA)',type:'number'},
      {name:'meuble',label:'Meublé',type:'select',options:['Oui','Non']},
      {name:'equipementsImmo',label:'Équipements',type:'checkboxes',options:['Climatisation','Groupe électrogène',"Réservoir d'eau",'Gardiennage 24h/24','Parking']}]}
  ]},
  { id:'electronique', name:'Électronique', icon:'📱', subs:[
    { id:'telephones', name:'Téléphones & Smartphones', fields:[
      {name:'marque',label:'Marque',type:'text'},
      {name:'stockage',label:'Stockage',type:'select',options:['64 Go','128 Go','256 Go','512 Go','1 To']},
      {name:'couleur',label:'Couleur',type:'text'},
      {name:'ram',label:'RAM',type:'select',options:['2 Go','3 Go','4 Go','6 Go','8 Go','12 Go','16 Go']},
      {name:'accessoires',label:'Accessoires inclus',type:'checkboxes',options:["Boîte d'origine",'Chargeur','Facture']}]},
    { id:'tablettes', name:'Tablettes', fields:[
      {name:'marque',label:'Marque',type:'text'},
      {name:'stockage',label:'Stockage',type:'select',options:['64 Go','128 Go','256 Go','512 Go','1 To']},
      {name:'couleur',label:'Couleur',type:'text'},
      {name:'ram',label:'RAM',type:'select',options:['2 Go','4 Go','6 Go','8 Go','12 Go','16 Go']},
      {name:'accessoires',label:'Accessoires inclus',type:'checkboxes',options:["Boîte d'origine",'Chargeur','Facture']}]},
    { id:'ordinateurs', name:'Ordinateurs & Laptops', fields:[
      {name:'marque',label:'Marque',type:'text'},
      {name:'stockage',label:'Stockage',type:'select',options:['128 Go','256 Go','512 Go','1 To','2 To']},
      {name:'couleur',label:'Couleur',type:'text'},
      {name:'ram',label:'RAM',type:'select',options:['4 Go','8 Go','16 Go','32 Go','64 Go']},
      {name:'accessoires',label:'Accessoires inclus',type:'checkboxes',options:["Boîte d'origine",'Chargeur','Facture']}]},
    { id:'tv-audio-video', name:'TV, Audio & Vidéo', fields:[
      {name:'marque',label:'Marque',type:'text'},{name:'couleur',label:'Couleur',type:'text'},{name:'type',label:'Type',type:'text'}]},
    { id:'consoles-jeux', name:'Consoles & Jeux vidéo', fields:[
      {name:'marque',label:'Marque',type:'text'},
      {name:'stockage',label:'Stockage',type:'select',options:['128 Go','256 Go','512 Go','1 To','2 To']},
      {name:'couleur',label:'Couleur',type:'text'}]},
    { id:'appareils-photo', name:'Appareils photo', fields:[
      {name:'marque',label:'Marque',type:'text'},{name:'couleur',label:'Couleur',type:'text'},{name:'type',label:'Type',type:'text'}]},
    { id:'accessoires-tech', name:'Accessoires tech', fields:[
      {name:'marque',label:'Marque',type:'text'},{name:'couleur',label:'Couleur',type:'text'},{name:'type',label:'Type',type:'text'}]}
  ]},
  { id:'mode', name:'Mode', icon:'👗', subs:[
    { id:'vetements-femme', name:'Vêtements Femme', fields:[{name:'taille',label:'Taille',type:'text'}]},
    { id:'vetements-homme', name:'Vêtements Homme', fields:[{name:'taille',label:'Taille',type:'text'}]},
    { id:'vetements-enfant', name:'Vêtements Enfant & Bébé', fields:[{name:'taille',label:'Taille',type:'text'}]},
    { id:'chaussures', name:'Chaussures', fields:[{name:'pointure',label:'Pointure',type:'number'}]},
    { id:'montres-bijoux', name:'Montres & Bijoux', fields:[]},
    { id:'sacs-bagagerie', name:'Sacs & Bagagerie', fields:[]},
    { id:'accessoires-mode', name:'Accessoires', fields:[{name:'type',label:'Type',type:'text'}]}
  ]},
  { id:'maison-jardin', name:'Maison & Jardin', icon:'🛋️', subs:[
    { id:'meubles', name:'Meubles', fields:[{name:'matiere',label:'Matière',type:'text'},{name:'couleur',label:'Couleur',type:'text'}]},
    { id:'electromenager', name:'Électroménager', fields:[{name:'marque',label:'Marque',type:'text'},{name:'couleur',label:'Couleur',type:'text'}]},
    { id:'decoration', name:'Décoration', fields:[{name:'matiere',label:'Matière',type:'text'},{name:'couleur',label:'Couleur',type:'text'}]},
    { id:'vaisselle-cuisine', name:'Vaisselle & Cuisine', fields:[{name:'matiere',label:'Matière',type:'text'},{name:'type',label:'Type',type:'text'}]},
    { id:'linge-maison', name:'Linge de maison', fields:[{name:'matiere',label:'Matière',type:'text'},{name:'couleur',label:'Couleur',type:'text'}]},
    { id:'jardin-exterieur', name:'Jardin & Extérieur', fields:[{name:'type',label:'Type',type:'text'},{name:'matiere',label:'Matière',type:'text'}]},
    { id:'bricolage-outillage', name:'Bricolage & Outillage', fields:[{name:'marque',label:'Marque',type:'text'},{name:'type',label:'Type',type:'text'}]}
  ]},
  { id:'emploi', name:'Emploi', icon:'💼', subs:[
    { id:'offres-emploi', name:"Offres d'emploi", fields:[
      {name:'contrat',label:'Type de contrat',type:'select',options:['CDI','CDD','Stage','Freelance']},
      {name:'secteur',label:'Secteur',type:'text'}]},
    { id:'demandes-emploi', name:"Demandes d'emploi", fields:[
      {name:'domaine',label:'Domaine',type:'text'},{name:'experience',label:"Années d'expérience",type:'number'}]},
    { id:'stages-alternance', name:'Stages & Alternance', fields:[
      {name:'secteur',label:'Secteur',type:'text'},{name:'duree',label:'Durée',type:'text'}]},
    { id:'freelance-missions', name:'Freelance & Missions', fields:[
      {name:'domaine',label:'Domaine',type:'text'},{name:'secteur',label:'Secteur',type:'text'}]}
  ]},
  { id:'services', name:'Services', icon:'🛠️', subs:[
    { id:'reparation', name:'Réparation & Dépannage', fields:[{name:'domaine',label:'Domaine',type:'text'}]},
    { id:'cours', name:'Cours & Formations', fields:[{name:'matiere',label:'Matière',type:'text'},{name:'niveau',label:'Niveau',type:'text'}]},
    { id:'evenementiel', name:'Événementiel & Traiteur', fields:[{name:'typeEvenement',label:"Type d'événement",type:'text'}]},
    { id:'transport-demenagement', name:'Transport & Déménagement', fields:[{name:'zone',label:'Zone couverte',type:'text'},{name:'typeVehicule',label:'Type de véhicule',type:'text'}]},
    { id:'beaute-bien-etre', name:'Beauté & Bien-être', fields:[{name:'prestation',label:'Prestation',type:'text'}]},
    { id:'jardinage-entretien', name:'Jardinage & Entretien', fields:[{name:'prestation',label:'Type de prestation',type:'text'},{name:'zone',label:'Zone couverte',type:'text'}]},
    { id:'services-informatiques', name:'Services informatiques', fields:[{name:'domaine',label:'Domaine',type:'text'}]},
    { id:'hotels-auberges-residences', name:'Hôtels, Auberges & Résidences', fields: HOTELS_RESTOS_FIELDS },
    { id:'restaurants-cafes-traiteurs', name:'Restaurants, Cafés & Traiteurs', fields: HOTELS_RESTOS_FIELDS },
    { id:'credit-finance-assurance', name:'Crédit, Finance & Assurance', fields: FINANCE_ASSURANCE_FIELDS },
    { id:'comptabilite-gestion', name:'Comptabilité & Gestion', fields: FINANCE_ASSURANCE_FIELDS }
  ]},
  { id:'loisirs', name:'Loisirs & Divers', icon:'🎮', subs:[
    { id:'sport', name:'Sport & Fitness', fields:[{name:'type',label:'Type',type:'text'},{name:'marque',label:'Marque',type:'text'}]},
    { id:'livres-films-musique', name:'Livres, Films & Musique', fields:[{name:'type',label:'Type',type:'text'}]},
    { id:'instruments-musique', name:'Instruments de musique', fields:[{name:'marque',label:'Marque',type:'text'},{name:'type',label:'Type',type:'text'}]},
    { id:'jeux-jouets', name:'Jeux & Jouets', fields:[{name:'type',label:'Type',type:'text'},{name:'age',label:'Âge recommandé',type:'text'}]},
    { id:'velos-trottinettes', name:'Vélos & Trottinettes', fields:[{name:'marque',label:'Marque',type:'text'},{name:'couleur',label:'Couleur',type:'text'}]}
  ]},
  { id:'animaux', name:'Animaux', icon:'🐾', subs:[
    { id:'chiens', name:'Chiens', fields: ANIMAUX_FIELDS },
    { id:'chats', name:'Chats', fields: ANIMAUX_FIELDS },
    { id:'oiseaux-volailles', name:'Oiseaux & Volailles', fields: ANIMAUX_FIELDS },
    { id:'moutons-betail', name:'Moutons & Bétail', fields: ANIMAUX_FIELDS },
    { id:'accessoires-alimentation', name:'Accessoires & Alimentation', fields:[{name:'type',label:'Type',type:'text'}]}
  ]},
  { id:'agriculture', name:'Agriculture', icon:'🌾', subs:[
    { id:'materiel-agricole', name:'Matériel agricole', fields:[{name:'type',label:'Type de matériel',type:'text'},{name:'marque',label:'Marque',type:'text'}]},
    { id:'semences-engrais', name:'Semences & Engrais', fields:[{name:'type',label:'Type',type:'text'},{name:'quantite',label:'Quantité (kg)',type:'number'}]},
    { id:'produits-agricoles', name:'Produits agricoles', fields:[{name:'produit',label:'Produit',type:'text'},{name:'quantite',label:'Quantité (kg)',type:'number'}]},
    { id:'elevage', name:'Élevage', fields:[{name:'espece',label:'Espèce',type:'text'},{name:'quantite',label:'Quantité',type:'number'}]}
  ]},
  { id:'materiel-professionnel', name:'Matériel Professionnel', icon:'🏗️', subs:[
    { id:'btp-construction', name:'BTP & Construction', fields: MATERIEL_PRO_FIELDS },
    { id:'restaurant-hotellerie', name:'Matériel Restaurant & Hôtellerie', fields: MATERIEL_PRO_FIELDS },
    { id:'materiel-medical', name:'Matériel Médical', fields: MATERIEL_PRO_FIELDS },
    { id:'commerce-bureau', name:'Équipement Commerce & Bureau', fields: MATERIEL_PRO_FIELDS },
    { id:'outillage-machines', name:'Outillage & Machines industrielles', fields: MATERIEL_PRO_FIELDS },
    { id:'transport-manutention', name:'Transport & Manutention', fields: MATERIEL_PRO_FIELDS }
  ]}
];

/* ---------------------- UTILITAIRES IMAGES PLACEHOLDER (offline) ---------------------- */
function ph(label, hue){
  const bg1 = `hsl(${hue},60%,52%)`, bg2 = `hsl(${(hue+45)%360},60%,34%)`;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='480' height='360'>
    <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
    <stop offset='0' stop-color='${bg1}'/><stop offset='1' stop-color='${bg2}'/></linearGradient></defs>
    <rect width='480' height='360' fill='url(#g)'/>
    <text x='50%' y='50%' font-size='30' fill='white' font-family='Arial, sans-serif' font-weight='bold'
     text-anchor='middle' dominant-baseline='middle'>${label}</text></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

/* ---------------------- DONNÉES : UTILISATEURS DÉMO ---------------------- */
const DEMO_USERS = [
  { id:'u1', name:'Moussa Diop', phone:'77 123 45 67', email:'moussa.diop@example.sn', type:'particulier', role:'user', blocked:false },
  { id:'u2', name:'Fatou Sarr', phone:'70 234 56 78', email:'fatou.sarr@example.sn', type:'particulier', role:'user', blocked:false },
  { id:'u3', name:'Aïssatou Ndiaye', phone:'76 345 67 89', email:'aissatou.ndiaye@example.sn', type:'particulier', role:'user', blocked:false },
  { id:'u4', name:'Sénégal Auto Plus', phone:'33 821 45 67', email:'contact@senegalautoplus.sn', type:'pro', role:'user', blocked:false, shopDesc:"Concessionnaire de véhicules d'occasion importés d'Europe, basé à Dakar depuis 2015." },
  { id:'u5', name:'Ibrahima Fall', phone:'78 456 78 90', email:'ibrahima.fall@example.sn', type:'particulier', role:'user', blocked:false },
  { id:'u6', name:'Boutique Teranga Mobile', phone:'33 855 12 34', email:'contact@terangamobile.sn', type:'pro', role:'user', blocked:false, shopDesc:"Vente de téléphones et accessoires neufs et reconditionnés, garantie incluse." },
  { id:'u7', name:'Khadija Ba', phone:'77 567 89 01', email:'khadija.ba@example.sn', type:'particulier', role:'user', blocked:false },
  { id:'u8', name:'Mamadou Sow', phone:'76 678 90 12', email:'mamadou.sow@example.sn', type:'particulier', role:'user', blocked:false }
];

/* ---------------------- DONNÉES : SIGNALEMENTS (chargés depuis Supabase) ---------------------- */
function daysAgo(n){ return Date.now() - n*86400000; }

const CHAT_REPLIES = [
  "Bonjour, oui l'annonce est toujours disponible.",
  "Le prix affiché est légèrement négociable selon la quantité.",
  "Vous pouvez venir voir l'article demain matin si vous êtes disponible ?",
  "D'accord, je vous envoie ma localisation par la suite.",
  "Merci pour votre intérêt, je reviens vers vous rapidement.",
  "Oui bien sûr, on peut se rencontrer à un endroit qui vous arrange.",
  "Le paiement se fait à la remise, en espèces ou par Wave/Orange Money.",
  "Pas de souci, dites-moi l'heure qui vous convient le mieux."
];

/* ---------------------- DONNÉES : BANNIÈRES PARTENAIRES (publicité) ---------------------- */
const PARTNERS = [
  { id:'wave', name:'Wave', icon:'💸', tagline:"Envoyez et recevez de l'argent gratuitement, en un instant, partout au Sénégal.", cta:"Télécharger l'app", gradient:'linear-gradient(120deg,#00B5E2,#0071B9)' },
  { id:'orange', name:'Orange Money', icon:'📲', tagline:"Payez vos achats et transférez de l'argent, même sans internet.", cta:'Découvrir', gradient:'linear-gradient(120deg,#FF8B00,#E2571B)' },
  { id:'yobante', name:'Yobante Express', icon:'🚚', tagline:"Livraison rapide et sécurisée de vos colis partout au Sénégal, suivi en temps réel.", cta:'Expédier maintenant', gradient:'linear-gradient(120deg,#22B573,#0B7A44)' },
  { id:'teranga', name:'Teranga Assurance', icon:'🛡️', tagline:"Assurance auto et habitat dès 25 000 FCFA par an, souscription en ligne.", cta:'Obtenir un devis', gradient:'linear-gradient(120deg,#7B3FE4,#4A22B8)' },
  { id:'dakarweb', name:'Dakar Web Studio', icon:'💼', tagline:"Créez votre boutique en ligne et vendez davantage vos produits sur Airbubess.", cta:'Créer mon site', gradient:'linear-gradient(120deg,#F0326E,#B0125B)' }
];

/* ---------------------- VALIDATION ANTI-FAUX COMPTES (contrôles de format côté navigateur) ---------------------- */
// Domaines email jetables/temporaires couramment utilisés pour créer de faux comptes
const DISPOSABLE_EMAIL_DOMAINS = [
  'mailinator.com','tempmail.com','temp-mail.org','guerrillamail.com','10minutemail.com',
  'yopmail.com','trashmail.com','throwawaymail.com','fakeinbox.com','getnada.com',
  'dispostable.com','sharklasers.com','maildrop.cc','mintemail.com','moakt.com'
];
function isValidEmailFormat(email){
  return /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email);
}
function isDisposableEmail(email){
  const domain = email.split('@')[1];
  return domain ? DISPOSABLE_EMAIL_DOMAINS.includes(domain.toLowerCase()) : false;
}
function isValidSenegalPhone(raw){
  // Accepte les formats: 77 123 45 67 / 771234567 / +221 77 123 45 67 / 221771234567
  let digits = raw.replace(/[\s.\-]/g, '');
  digits = digits.replace(/^\+?221/, '');
  // Mobile sénégalais : 9 chiffres commençant par 70, 75, 76, 77 ou 78
  if(/^(70|75|76|77|78)\d{7}$/.test(digits)) return true;
  // Fixe sénégalais (Dakar/régions) : 9 chiffres commençant par 3
  if(/^3\d{8}$/.test(digits)) return true;
  return false;
}

/* ---------------------- ÉTAT DE L'APPLICATION ---------------------- */
const App = {
  state: {
    ads: [],
    users: DEMO_USERS,
    reports: [],
    currentUser: null,
    favorites: new Set(),
    chats: [],
    filters: { category:null, subcategory:null, region:null, ville:null, quartier:null, minPrice:'', maxPrice:'', sort:'recent', query:'', gratuitOnly:false },
    postDraft: null,
    otp: { method:'phone', contact:'', code:'', onSuccess:null },
    activeChatId: null,
    notifs: [],        // notifications serveur de l'utilisateur connecté
    searchAlerts: [],  // alertes de recherche sauvegardées localement
    searchAlertNotifs: [], // nouvelles annonces correspondant aux alertes
    pendingChatId: null, // conversation à ouvrir après connexion (clic sur notification)
    recoveryToken: null, // jeton Supabase Auth temporaire (type=recovery)
    banners: null,       // bannières partenaires/sponsors chargées depuis le serveur (gérables dans l'admin)
    pubBanners: null,    // bannières publicitaires partenaires (table Supabase public.banners)
    pubBannerLoaded: false,
    pubBannerAdminList: null,
    pubBannerAdminLoading: false,
    pubBannerAdminError: null,
    pubBannerFile: null,
    pubBannerPreview: null,
    pubBannerUploading: false,
    pubBannerDeleteConfirm: null,
    pubBannerFormDraft: null,
    bnEditorId: null,    // bannière en cours d'édition dans l'admin (null = création)
    bnImgDraft: null,    // image (dataURL) en attente d'enregistrement dans l'éditeur de bannière
    bnVideoDraft: null,  // vidéo (dataURL) en attente d'enregistrement dans l'éditeur de bannière
    bnGlobalOpen: false, // panneau « Dégradé global » (couleurs appliquées à toutes les bannières)
    creditPartners: null, // partenaires de crédit chargés du serveur (simulateur immo/véhicules)
    cpEditorId: null,     // partenaire de crédit en cours d'édition dans l'admin (null = création)
    cpImgDraft: null,     // logo (dataURL) en attente d'enregistrement dans l'éditeur crédit
    siteSettings: null,   // réglages du site (logo, nom, textes du pied de page, réseaux sociaux)
    siteLogoDraft: null,  // logo (dataURL) en attente dans l'onglet admin « Site » ('' = revenir au logo d'origine)
    defaultLogoSrc: null, // src du logo d'origine capturé avant tout usage (data URI en pack autonome, /logo.png en serveur)
    partnerIndex: 0,
    vitrinePackOn: true,
    vitrineShares: {},
    simulatedRevenue: 0,
    adminTab: 'overview',
    adminAdFilter: 'all',
    adminAuthed: false,  // session administrateur vérifiée par RPC Supabase (jeton opaque en mémoire JS)
    adminToken: null,    // jeton opaque RPC en mémoire uniquement (jamais persisté ni envoyé en Bearer JWT)
    adminAttempts: { count: 0, lockedUntil: 0 }, // verrouillage anti-bruteforce en mémoire
    userToken: null,     // jeton Bearer utilisateur Supabase en mémoire uniquement
    supabaseEnabled: false,
    authMode: 'login',   // 'login' | 'signup' (mode Supabase)
    aiOpen: false,       // panneau de l'assistante IA ouvert ?
    aiBusy: false,       // requête LLM en cours
    aiHistory: [],       // historique de conversation [{role, content}]
    aiGreeted: false,    // l'assistante a-t-elle déjà été ouverte par le visiteur ? (stoppe les clin d'œil)
    aiWinkTimer: null,   // intervalle de rappel du clin d'œil
    adsLoading: false,   // skeleton loader affiché lors de la 1ère visite (sans cache)
    adsLoaded: false,    // au moins un jeu d'annonces (cache ou Supabase) est chargé
    adsFromCache: false
  },

  /* ---------- INITIALISATION ---------- */
  init(){
    /* Capture du src du logo d'origine AVANT tout usage : dans le pack autonome
       (fichier ouvert en file:// ou hébergé sans serveur) le shell embarque le logo
       en data URI, tandis que la version serveur référence /logo.png. Sans cette
       capture, le pack remplacerait le logo intégré par /logo.png inexistant →
       image cassée déformée (en-tête, bulle et panneau de l'assistante). */
    const headerLogo = document.querySelector('header.site-header .logo img');
    if(headerLogo && headerLogo.src && !this.state.defaultLogoSrc) this.state.defaultLogoSrc = headerLogo.src;
    this.renderCatNav();
    this.populateRegionSelect(document.getElementById('searchRegion'), true);
    this.startPartnerBanner();
    this.loadSiteSettings();
    document.getElementById('searchInput').addEventListener('keydown', e=>{ if(e.key==='Enter') this.doHeaderSearch(); });
    document.getElementById('hamburgerBtn').addEventListener('click', ()=>this.openMobileMenu());
    window.addEventListener('hashchange', ()=>{
      if(this.hasRecoveryHashOrQuery()){
        this.checkAuthRecoveryCallback();
        return;
      }
      this.route();
    });
    // Porte dérobée administrateur : Ctrl + Alt + A (ou Cmd + Alt + A sur Mac).
    // Aucun bouton, aucun lien, aucun indice visible sur le site public.
    document.addEventListener('keydown', e=>{
      if((e.ctrlKey||e.metaKey) && e.altKey && !e.shiftKey && (e.code==='KeyA' || (e.key||'').toLowerCase()==='a')){
        e.preventDefault();
        this.openAdminAccess();
      }
    });
    const cachedAds = this.loadAdsFromCache();
    if(cachedAds && cachedAds.length){
      this.state.ads = cachedAds;
      this.state.adsLoaded = true;
      this.state.adsFromCache = true;
      this.state.adsLoading = false;
    } else if(this.isDirectSupabaseReady()){
      this.state.ads = [];
      this.state.adsLoading = true;
      this.state.adsLoaded = false;
    }
    const isRecoveryRedirect = this.checkAuthRecoveryCallback();
    if(!isRecoveryRedirect) this.route();
    this.loadSearchAlerts();
    this.loadBackendBootstrap();
    this.initNotificationSystem();
    this.updateNotifBadge();
    this.initAssistant();
    this.initPWAInstall();
    // Vérification périodique discrète des alertes de recherche actives
    if(this.isDirectSupabaseReady()){
      setInterval(()=>{
        if(this.state.searchAlerts && this.state.searchAlerts.length){
          this.refreshPublicAds(false);
        }
      }, 60000);
    }
  },
  authHeaders(){
    const token = this.state.userToken;
    const h = { 'Content-Type':'application/json' };
    if(token) h['Authorization'] = 'Bearer ' + token;
    return h;
  },
  /* ---------- CLIENT SUPABASE DIRECT (100 % navigateur, compatible Netlify statique) ---------- */
  ADMIN_MAX_ATTEMPTS: 5,
  ADMIN_LOCK_MS: 15 * 60 * 1000,
  getSupabaseConfig(){
    const winCfg = (typeof window !== 'undefined' && window.__AIRBUBESS_CONFIG__) || {};
    const metaUrl = document.querySelector('meta[name="supabase-url"]')?.getAttribute('content') || '';
    const metaKey = document.querySelector('meta[name="supabase-anon-key"]')?.getAttribute('content') || '';
    const supabaseUrl = String(winCfg.supabaseUrl || metaUrl || '').trim().replace(/\/+$/, '');
    const supabaseAnonKey = String(winCfg.supabaseAnonKey || metaKey || '').trim();
    return { supabaseUrl, supabaseAnonKey };
  },
  isDirectSupabaseReady(){
    const cfg = this.getSupabaseConfig();
    return Boolean(cfg.supabaseUrl && cfg.supabaseAnonKey && /^https?:\/\//i.test(cfg.supabaseUrl));
  },
  isAdminRpcUnauthorized(res){
    if(!res) return false;
    if(res.status === 401) return true;
    const d = res.data;
    if(!d) return false;
    return d.error === 'unauthorized' || d.code === '28000' || String(d.message || '').toLowerCase().includes('unauthorized');
  },
  handleAdminRpcUnauthorized(res){
    if(this.isAdminRpcUnauthorized(res)){
      this.state.adminToken = null;
      this.state.adminAuthed = false;
      this.toast('Session expirée — reconnectez-vous à votre espace admin.');
      return true;
    }
    return false;
  },
  adminRpcErrorToast(res, fallbackLabel){
    const d = (res && res.data && typeof res.data === 'object') ? res.data : {};
    const code = d.code || '';
    const msg = d.message || d.error || d.details || '';
    if(res && (res.status === 404 || code === 'PGRST202')){
      this.toast(`⚠️ Fonction RPC manquante dans Supabase (${code || '404'}). Exécutez le script SQL admin.`);
      return;
    }
    const suffix = [code, msg].filter(Boolean).join(' : ');
    this.toast((fallbackLabel || 'Action impossible dans Supabase.') + (suffix ? ' (' + suffix + ')' : ''));
  },
  sbGenId(prefix){
    if(typeof crypto !== 'undefined' && crypto.randomUUID){
      return prefix + '_' + crypto.randomUUID().replace(/-/g, '');
    }
    return prefix + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  },
  async sbAuthFetch(path, options, tokenOverride){
    const cfg = this.getSupabaseConfig();
    if(!cfg.supabaseUrl || !cfg.supabaseAnonKey) throw new Error('supabase_not_configured');
    const opts = options || {};
    const headers = {
      'apikey': cfg.supabaseAnonKey,
      'Content-Type': 'application/json',
      ...(opts.headers || {})
    };
    const token = tokenOverride || null;
    headers['Authorization'] = 'Bearer ' + (token || cfg.supabaseAnonKey);
    const res = await fetch(cfg.supabaseUrl + '/auth/v1' + path, {
      ...opts,
      headers,
      cache: 'no-store'
    });
    const text = await res.text();
    let data = null;
    if(text){
      try{ data = JSON.parse(text); }catch{ data = { message: text }; }
    }
    return { ok: res.ok, status: res.status, data };
  },
  async sbRestFetch(path, options, useUserToken = true){
    const cfg = this.getSupabaseConfig();
    if(!cfg.supabaseUrl || !cfg.supabaseAnonKey) throw new Error('supabase_not_configured');
    const opts = options || {};
    const token = useUserToken ? this.state.userToken : null;
    const headers = {
      'apikey': cfg.supabaseAnonKey,
      'Authorization': 'Bearer ' + (token || cfg.supabaseAnonKey),
      'Content-Type': 'application/json',
      ...(opts.headers || {})
    };
    const res = await fetch(cfg.supabaseUrl + '/rest/v1' + path, {
      ...opts,
      headers,
      cache: 'no-store'
    });
    if(res.status === 204) return { ok: res.ok, status: res.status, data: null };
    const text = await res.text();
    let data = null;
    if(text){
      try{ data = JSON.parse(text); }catch{ data = { message: text }; }
    }
    return { ok: res.ok, status: res.status, data };
  },
  async sbRpc(fnName, params){
    const cfg = this.getSupabaseConfig();
    if(!cfg.supabaseUrl || !cfg.supabaseAnonKey) throw new Error('supabase_not_configured');
    const res = await fetch(cfg.supabaseUrl + '/rest/v1/rpc/' + encodeURIComponent(fnName), {
      method: 'POST',
      headers: {
        'apikey': cfg.supabaseAnonKey,
        'Authorization': 'Bearer ' + cfg.supabaseAnonKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(params || {}),
      cache: 'no-store'
    });
    if(res.status === 204) return { ok: res.ok, status: res.status, data: null };
    const text = await res.text();
    let data = null;
    if(text){
      try{ data = JSON.parse(text); }catch{ data = { message: text }; }
    }
    return { ok: res.ok, status: res.status, data };
  },
  sbMapProfile(p){
    if(!p) return null;
    return {
      id: p.id,
      name: p.name || 'Utilisateur',
      phone: p.phone || '',
      email: p.email || '',
      type: p.type === 'pro' ? 'pro' : 'particulier',
      role: p.role === 'admin' ? 'admin' : 'user',
      blocked: Boolean(p.blocked),
      shopDesc: p.shop_desc || '',
      vitrinePackOn: p.vitrine_pack_on !== undefined ? Boolean(p.vitrine_pack_on) : true,
      vitrineShares: Number(p.vitrine_shares || 0)
    };
  },
  PUBLIC_ADS_CACHE_KEY: 'airbubess_public_ads_cache_v1',
  PUBLIC_ADS_LIMIT: 20,
  ADS_CARD_SELECT_FULL: 'id,title,price,gratuit,category,subcategory,region,ville,quartier,status,badges,photos,seller_id,created_at,etat,livraison_disponible',
  ADS_CARD_SELECT_SAFE: 'id,title,price,gratuit,category,subcategory,region,ville,quartier,status,badges,photos,seller_id,created_at',
  loadAdsFromCache(){
    try{
      const raw = localStorage.getItem(this.PUBLIC_ADS_CACHE_KEY);
      if(!raw) return null;
      const parsed = JSON.parse(raw);
      const list = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.ads) ? parsed.ads : null);
      if(!list || !list.length) return null;
      return list.slice(0, this.PUBLIC_ADS_LIMIT);
    }catch(_){ return null; }
  },
  saveAdsToCache(ads){
    if(!Array.isArray(ads)) return;
    const toCompact = (list)=>list.slice(0, this.PUBLIC_ADS_LIMIT).map(a=>({
      id: a.id,
      title: a.title || '',
      price: Number(a.price || 0),
      gratuit: Boolean(a.gratuit),
      category: a.category || '',
      subcategory: a.subcategory || '',
      region: a.region || '',
      ville: a.ville || '',
      quartier: a.quartier || '',
      etat: a.etat || '',
      livraison_disponible: Boolean(a.livraison_disponible),
      surDevis: Boolean(a.surDevis || (a.attrs && (a.attrs.surDevis || a.attrs.prixSurDevis))),
      status: a.status || 'Validee',
      badges: Array.isArray(a.badges) ? a.badges : [],
      photos: Array.isArray(a.photos) && a.photos.length ? [a.photos[0]] : [],
      sellerId: a.sellerId || '',
      views: Number(a.views || 0),
      createdAt: Number(a.createdAt || Date.now()),
      _partial: true
    }));
    const compact = toCompact(ads);
    try{
      localStorage.setItem(this.PUBLIC_ADS_CACHE_KEY, JSON.stringify({ ts: Date.now(), ads: compact }));
    }catch(_){
      try{
        // Si le quota est atteint (images inline base64), ne garde que les 12 plus récentes sans base64 géant
        const slim = compact.slice(0, 12).map(a=>({
          ...a,
          photos: a.photos.filter(p => typeof p === 'string' && (!p.startsWith('data:') || p.length < 180000))
        }));
        localStorage.setItem(this.PUBLIC_ADS_CACHE_KEY, JSON.stringify({ ts: Date.now(), ads: slim }));
      }catch(__){}
    }
  },
  async fetchPublicAdsLite(limit = 20, useUserToken = false){
    const n = Math.max(1, Math.min(200, Number(limit) || this.PUBLIC_ADS_LIMIT));
    const sel = this._adsCardSelectMode === 'safe' ? this.ADS_CARD_SELECT_SAFE : this.ADS_CARD_SELECT_FULL;
    let res = await this.sbRestFetch(`/ads?select=${sel}&order=created_at.desc&limit=${n}`, { method:'GET' }, useUserToken);
    if(!res.ok && res.status === 401 && useUserToken){
      res = await this.sbRestFetch(`/ads?select=${sel}&order=created_at.desc&limit=${n}`, { method:'GET' }, false);
    }
    if(!res.ok && this._adsCardSelectMode !== 'safe' && (res.status === 400 || res.status === 404)){
      const errTxt = JSON.stringify(res.data || {});
      if(/42703|PGRST204|column|does not exist|etat|livraison_disponible/i.test(errTxt)){
        this._adsCardSelectMode = 'safe';
        res = await this.sbRestFetch(`/ads?select=${this.ADS_CARD_SELECT_SAFE}&order=created_at.desc&limit=${n}`, { method:'GET' }, useUserToken);
      }
    }
    return res;
  },
  async fetchFullAdById(adId){
    if(!adId || !this.isDirectSupabaseReady()) return null;
    try{
      const res = await this.sbRestFetch('/ads?id=eq.' + encodeURIComponent(adId) + '&select=*&limit=1', { method:'GET' }, Boolean(this.state.userToken));
      if(res.ok && Array.isArray(res.data) && res.data[0]){
        const mapped = this.sbMapAd(res.data[0]);
        const idx = this.state.ads.findIndex(x=>x.id===adId);
        if(idx !== -1) this.state.ads[idx] = mapped;
        else this.state.ads.push(mapped);
        return mapped;
      }
    }catch(_){}
    return null;
  },
  adSkeletonGridHTML(count = 8){
    return Array.from({ length: count }).map(()=>`
      <div class="ad-skeleton-card" aria-hidden="true">
        <div class="sk-thumb sk-shimmer"></div>
        <div class="sk-body">
          <div class="sk-line price sk-shimmer"></div>
          <div class="sk-line title sk-shimmer"></div>
          <div class="sk-line loc sk-shimmer"></div>
        </div>
      </div>`).join('');
  },
  sbMapAd(a){
    let photos = [];
    const rawMedia = a.photos !== undefined ? a.photos : a.images;
    if(Array.isArray(rawMedia)){
      photos = rawMedia;
    } else if(typeof rawMedia === 'string'){
      try{
        const parsed = JSON.parse(rawMedia);
        if(Array.isArray(parsed)) photos = parsed;
      }catch(e){ photos = []; }
    }
    let badges = [];
    if(Array.isArray(a.badges)){
      badges = [...a.badges];
    } else if(typeof a.badges === 'string'){
      try{
        const parsedB = JSON.parse(a.badges);
        if(Array.isArray(parsedB)) badges = parsedB;
      }catch(e){ badges = []; }
    }
    if(a.is_premium && !badges.includes('premium')) badges.push('premium');
    if(a.is_pro && !badges.includes('pro')) badges.push('pro');
    if(a.is_urgent && !badges.includes('urgent')) badges.push('urgent');
    const rawDetails = (a.details && typeof a.details === 'object' && !Array.isArray(a.details)) ? a.details : {};
    const rawAttrs = (a.attrs && typeof a.attrs === 'object' && !Array.isArray(a.attrs)) ? a.attrs : {};
    const attrs = { ...rawDetails, ...rawAttrs };
    const etat = String(a.etat || attrs.etat || attrs.etatBien || '').trim();
    const livraisonDisponible = typeof a.livraison_disponible === 'boolean'
      ? a.livraison_disponible
      : (typeof attrs.livraison_disponible === 'boolean'
        ? attrs.livraison_disponible
        : String(attrs.livraisonDisponible || '').toLowerCase() === 'oui');
    const whatsapp = String(a.whatsapp || attrs.whatsapp || '').trim();
    const couleur = String(a.couleur || attrs.couleur || '').trim();
    const matiere = String(a.matiere || attrs.matiere || '').trim();
    const marque = String(a.marque || attrs.marque || '').trim();
    const genre = String(a.genre || attrs.genre || '').trim();
    const isPartial = (a.description === undefined && a.attrs === undefined && a.details === undefined);
    return {
      id: a.id,
      title: a.title || '',
      description: a.description || '',
      price: Number(a.price || 0),
      gratuit: Boolean(a.gratuit),
      category: a.category,
      subcategory: a.subcategory,
      region: a.region || '',
      ville: a.ville || attrs.ville || '',
      quartier: a.quartier || attrs.quartier || '',
      etat,
      livraison_disponible: livraisonDisponible,
      surDevis: Boolean(a.surDevis || a.sur_devis || attrs.surDevis || attrs.prixSurDevis),
      whatsapp,
      couleur,
      matiere,
      marque,
      genre,
      details: attrs,
      photos,
      sellerId: a.seller_id,
      status: a.status || 'Validee',
      refusalReason: a.refusal_reason || undefined,
      badges,
      views: Number(a.views || 0),
      attrs,
      createdAt: a.created_at ? new Date(a.created_at).getTime() : Date.now(),
      _partial: isPartial
    };
  },
  compressDataUrl(dataUrl, maxDim = 900, quality = 0.75, maxBytes = 150 * 1024){
    return new Promise(resolve=>{
      if(!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')){
        resolve(dataUrl);
        return;
      }
      if(dataUrl.startsWith('data:image/svg+xml')){
        resolve(dataUrl);
        return;
      }
      const estimateBytes = (du)=>{
        const comma = du.indexOf(',');
        return comma === -1 ? du.length : Math.floor((du.length - comma - 1) * 0.75);
      };
      const img = new Image();
      img.onload = ()=>{
        try{
          let srcW = img.naturalWidth || img.width;
          let srcH = img.naturalHeight || img.height;
          if(!srcW || !srcH){ resolve(dataUrl); return; }
          const targetDims = [maxDim, Math.min(maxDim, 760), Math.min(maxDim, 620)];
          const qualities = [quality, Math.max(0.45, quality - 0.1), 0.58, 0.5, 0.42];
          let bestOut = null;
          let preferredMime = 'image/jpeg';
          try{
            const probe = document.createElement('canvas');
            probe.width = 2; probe.height = 2;
            if(probe.toDataURL('image/webp', 0.75).startsWith('data:image/webp')){
              preferredMime = 'image/webp';
            }
          }catch(_){}

          for(let di = 0; di < targetDims.length; di++){
            const lim = targetDims[di];
            let w = srcW, h = srcH;
            if(w > lim || h > lim){
              if(w >= h){ h = Math.max(1, Math.round(h * lim / w)); w = lim; }
              else { w = Math.max(1, Math.round(w * lim / h)); h = lim; }
            }
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            if(!ctx){ resolve(dataUrl); return; }
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, w, h);
            ctx.drawImage(img, 0, 0, w, h);
            for(let qi = 0; qi < qualities.length; qi++){
              const q = qualities[qi];
              const candidate = canvas.toDataURL(preferredMime, q);
              if(!bestOut || candidate.length < bestOut.length) bestOut = candidate;
              if(estimateBytes(candidate) <= maxBytes){
                resolve(candidate);
                return;
              }
            }
          }
          resolve(bestOut && bestOut.length < dataUrl.length ? bestOut : dataUrl);
        }catch(e){
          resolve(dataUrl);
        }
      };
      img.onerror = ()=> resolve(dataUrl);
      img.src = dataUrl;
    });
  },
  compressImageFile(file, maxDim = 900, quality = 0.75, maxBytes = 150 * 1024){
    return new Promise(resolve=>{
      const reader = new FileReader();
      reader.onload = async e=>{
        const raw = e.target && e.target.result;
        if(!raw || typeof raw !== 'string'){ resolve(null); return; }
        const compressed = await this.compressDataUrl(raw, maxDim, quality, maxBytes);
        resolve(compressed);
      };
      reader.onerror = ()=> resolve(null);
      reader.readAsDataURL(file);
    });
  },
  dataUrlToBlob(dataUrl){
    try{
      if(!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:')) return null;
      const comma = dataUrl.indexOf(',');
      if(comma === -1) return null;
      const header = dataUrl.slice(5, comma);
      const mime = header.split(';')[0] || 'image/jpeg';
      const isBase64 = /;base64/i.test(header);
      const raw = dataUrl.slice(comma + 1);
      if(!isBase64){
        return new Blob([decodeURIComponent(raw)], { type: mime });
      }
      const binStr = atob(raw);
      const len = binStr.length;
      const bytes = new Uint8Array(len);
      for(let i = 0; i < len; i++) bytes[i] = binStr.charCodeAt(i);
      return new Blob([bytes], { type: mime });
    }catch(_){
      return null;
    }
  },
  async uploadAdPhotoToStorage(dataUrl, adId, index = 0){
    if(!dataUrl || typeof dataUrl !== 'string') return { url: dataUrl, usedFallback: false };
    if(!dataUrl.startsWith('data:image/') || dataUrl.startsWith('data:image/svg+xml')){
      return { url: dataUrl, usedFallback: false };
    }
    const cfg = this.getSupabaseConfig();
    if(!cfg.supabaseUrl || !cfg.supabaseAnonKey){
      return { url: dataUrl, usedFallback: true, reason: 'supabase_not_configured' };
    }
    const blob = this.dataUrlToBlob(dataUrl);
    if(!blob) return { url: dataUrl, usedFallback: true, reason: 'blob_convert_failed' };
    const mime = String(blob.type || 'image/jpeg').toLowerCase();
    const ext = mime.includes('webp') ? 'webp' : (mime.includes('png') ? 'png' : (mime.includes('gif') ? 'gif' : 'jpg'));
    const safeAdId = String(adId || 'ad').replace(/[^a-zA-Z0-9_-]/g, '');
    const safeName = `${safeAdId}_${index}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}.${ext}`;
    try{
      const res = await fetch(`${cfg.supabaseUrl}/storage/v1/object/ads-photos/${safeName}`, {
        method: 'POST',
        headers: {
          'apikey': cfg.supabaseAnonKey,
          'Authorization': 'Bearer ' + (this.state.userToken || cfg.supabaseAnonKey),
          'Content-Type': mime,
          'cache-control': '31536000',
          'x-upsert': 'true'
        },
        body: blob
      });
      if(res.ok){
        return {
          url: `${cfg.supabaseUrl}/storage/v1/object/public/ads-photos/${safeName}`,
          usedFallback: false
        };
      }
      const errText = await res.text().catch(()=>'');
      return { url: dataUrl, usedFallback: true, reason: `HTTP ${res.status} ${errText.slice(0, 120)}` };
    }catch(e){
      return { url: dataUrl, usedFallback: true, reason: e && e.message ? e.message : 'network_error' };
    }
  },
  sbMapBanner(b){
    return {
      id: b.id,
      slot: b.slot || 'carrousel',
      name: b.name || '',
      icon: b.icon || '✨',
      tagline: b.tagline || '',
      cta: b.cta || 'Découvrir',
      link: b.link || '',
      img: b.img || null,
      video: b.video || null,
      c1: b.c1 || '#1565C0',
      c2: b.c2 || '#0B7A44',
      bgMode: b.bg_mode === 'media' ? 'media' : 'gradient',
      order: Number(b.sort_order || 0),
      active: b.active !== false
    };
  },
  sbMapCreditPartner(p){
    return {
      id: p.id,
      name: p.name || '',
      icon: p.icon || '🏦',
      img: p.img || null,
      tagline: p.tagline || '',
      rate: Number(p.rate ?? 7),
      minAmount: Number(p.min_amount ?? 100000),
      maxAmount: Number(p.max_amount ?? 50000000),
      maxMonths: Number(p.max_months ?? 84),
      cta: p.cta || 'Demander un crédit',
      link: p.link || '',
      c1: p.c1 || '#1565C0',
      c2: p.c2 || '#0B7A44',
      order: Number(p.sort_order || 0),
      active: p.active !== false
    };
  },
  sanitizeExternalUrl(raw){
    const s = String(raw || '').trim();
    if(!s) return '';
    try{
      const u = new URL(s);
      if(u.protocol === 'https:' || u.protocol === 'http:') return u.href;
    }catch(e){ /* URL invalide */ }
    return '';
  },
  normalizeMobileApps(ma){
    const src = ma && typeof ma === 'object' ? ma : {};
    return {
      googlePlayUrl: this.sanitizeExternalUrl(src.google_play_url ?? src.googlePlayUrl ?? ''),
      googlePlayVisible: (src.google_play_visible ?? src.googlePlayVisible) !== false,
      appStoreUrl: this.sanitizeExternalUrl(src.app_store_url ?? src.appStoreUrl ?? ''),
      appStoreVisible: (src.app_store_visible ?? src.appStoreVisible) !== false
    };
  },
  normalizeFooterPages(fp){
    const src = fp && typeof fp === 'object' && !Array.isArray(fp) ? fp : {};
    const out = {};
    for(const [k, v] of Object.entries(src)){
      if(v && typeof v === 'object'){
        out[k] = {
          title: String(v.title || '').slice(0, 140),
          content: String(v.content || '').slice(0, 20000),
          updatedAt: String(v.updated_at || v.updatedAt || '')
        };
      }
    }
    return out;
  },
  sbMapSiteSettings(s){
    if(!s) return null;
    return {
      logoImg: s.logo_img || null,
      logoName: s.logo_name || 'Airbubess',
      footerAbout: s.footer_about || '',
      footerContact: s.footer_contact || '',
      copyright: s.copyright || '© 2026 Airbubess Sénégal — Tous droits réservés. La plateforme sénégalaise de petites annonces gratuites : immobilier, véhicules, emploi et services.',
      social: s.social && typeof s.social === 'object' ? s.social : {},
      mobileApps: this.normalizeMobileApps(s.mobile_apps || s.mobileApps),
      footerPages: this.normalizeFooterPages(s.footer_pages || s.footerPages),
      videoBanner: s.video_banner && typeof s.video_banner === 'object' ? s.video_banner : undefined,
      supportEmail: s.support_email || 'support@airbubess.sn',
      allowProSignup: s.allow_pro_signup !== false,
      allowEmailLogin: s.allow_email_login !== false
    };
  },
  sbApplySiteSettingsRow(row){
    const mapped = this.sbMapSiteSettings(row);
    if(!mapped) return null;
    this.state.siteSettings = {
      ...this.FALLBACK_SITE,
      ...mapped,
      social: { ...this.FALLBACK_SITE.social, ...(mapped.social||{}) },
      mobileApps: { ...this.FALLBACK_SITE.mobileApps, ...(mapped.mobileApps||{}) },
      footerPages: { ...(mapped.footerPages||{}) },
      videoBanner: { ...this.FALLBACK_SITE.videoBanner, ...(mapped.videoBanner||{}) }
    };
    this.applySiteSettings();
    return this.state.siteSettings;
  },
  async sbFetchBanners(useUserToken = false){
    const res = await this.sbRestFetch('/banners?select=*&order=sort_order.asc', { method:'GET' }, useUserToken);
    if(res.ok && Array.isArray(res.data)) return res.data.map(b=>this.sbMapBanner(b));
    return null;
  },
  async sbFetchCreditPartners(useUserToken = false){
    const res = await this.sbRestFetch('/credit_partners?select=*&order=sort_order.asc', { method:'GET' }, useUserToken);
    if(res.ok && Array.isArray(res.data)) return res.data.map(p=>this.sbMapCreditPartner(p));
    return null;
  },
  sbSerializeBanner(b, idx){
    return {
      id: b.id || this.sbGenId('b'),
      slot: ['gauche','droit','carrousel'].includes(b.slot) ? b.slot : 'carrousel',
      name: String(b.name || '').slice(0, 120),
      icon: String(b.icon || '').slice(0, 16),
      tagline: String(b.tagline || '').slice(0, 300),
      cta: String(b.cta || 'Découvrir').slice(0, 80),
      link: String(b.link || '').slice(0, 500),
      img: b.img || null,
      video: b.video || null,
      c1: String(b.c1 || '#1565C0').slice(0, 20),
      c2: String(b.c2 || '#0B7A44').slice(0, 20),
      bg_mode: b.bgMode === 'media' || b.bg_mode === 'media' ? 'media' : 'gradient',
      sort_order: typeof idx === 'number' ? idx : Number(b.order ?? b.sort_order ?? 0),
      active: b.active !== false
    };
  },
  sbSerializeCreditPartner(p, idx){
    return {
      id: p.id || this.sbGenId('cp'),
      name: String(p.name || '').slice(0, 120),
      icon: String(p.icon || '🏦').slice(0, 16),
      img: p.img || null,
      tagline: String(p.tagline || '').slice(0, 300),
      rate: Number(p.rate ?? 7),
      min_amount: Math.max(0, Math.round(Number(p.minAmount ?? p.min_amount ?? 100000))),
      max_amount: Math.max(0, Math.round(Number(p.maxAmount ?? p.max_amount ?? 50000000))),
      max_months: Math.max(1, Math.round(Number(p.maxMonths ?? p.max_months ?? 84))),
      cta: String(p.cta || 'Demander un crédit').slice(0, 80),
      link: String(p.link || '').slice(0, 500),
      c1: String(p.c1 || '#1565C0').slice(0, 20),
      c2: String(p.c2 || '#0B7A44').slice(0, 20),
      sort_order: typeof idx === 'number' ? idx : Number(p.order ?? p.sort_order ?? 0),
      active: p.active !== false
    };
  },
  sbSerializeSiteSettings(overrides){
    const cur = this.state.siteSettings || this.FALLBACK_SITE;
    const ma = this.normalizeMobileApps(cur.mobileApps);
    const fpSrc = cur.footerPages && typeof cur.footerPages === 'object' ? cur.footerPages : {};
    const fpOut = {};
    for(const [k, v] of Object.entries(fpSrc)){
      if(v && typeof v === 'object'){
        fpOut[k] = {
          title: String(v.title || '').slice(0, 140),
          content: String(v.content || '').slice(0, 20000),
          updated_at: String(v.updatedAt || v.updated_at || '')
        };
      }
    }
    const base = {
      logo_img: cur.logoImg || null,
      logo_name: String(cur.logoName || 'Airbubess').slice(0, 60),
      footer_about: String(cur.footerAbout || '').slice(0, 600),
      footer_contact: String(cur.footerContact || '').slice(0, 400),
      copyright: String(cur.copyright || '© 2026 Airbubess Sénégal — Tous droits réservés. La plateforme sénégalaise de petites annonces gratuites : immobilier, véhicules, emploi et services.').slice(0, 200),
      social: { ...this.FALLBACK_SITE.social, ...(cur.social || {}) },
      mobile_apps: {
        google_play_url: ma.googlePlayUrl,
        google_play_visible: ma.googlePlayVisible,
        app_store_url: ma.appStoreUrl,
        app_store_visible: ma.appStoreVisible
      },
      footer_pages: fpOut,
      video_banner: { ...this.FALLBACK_SITE.videoBanner, ...(cur.videoBanner || {}) },
      support_email: String(cur.supportEmail || 'support@airbubess.sn').slice(0, 120),
      allow_pro_signup: cur.allowProSignup !== false,
      allow_email_login: cur.allowEmailLogin !== false
    };
    return overrides ? { ...base, ...overrides } : base;
  },
  async sbFetchAppConfig(){
    const res = await this.sbRestFetch('/app_config?select=key,value,updated_at', { method:'GET' }, false);
    if(!res.ok || !Array.isArray(res.data)) return null;
    const map = {};
    for(const row of res.data){
      if(row && row.key) map[row.key] = row.value;
    }
    return map;
  },
  sbApplyAppConfigMap(map){
    if(!map || typeof map !== 'object') return false;
    if(!(this._appConfigLoadedKeys instanceof Set)) this._appConfigLoadedKeys = new Set();
    let changed = false;
    if(Object.prototype.hasOwnProperty.call(map, 'banners') && Array.isArray(map.banners)){
      this._appConfigLoadedKeys.add('banners');
      const next = map.banners.map((b, i)=>this.sbMapBanner({ ...b, sort_order: b.sort_order ?? i }));
      const prevSig = JSON.stringify((this.state.banners || []).map(x=>[x.id,x.slot,x.name,x.tagline,x.cta,x.link,x.c1,x.c2,x.bgMode,x.active,Boolean(x.img),Boolean(x.video),x.img?x.img.length:0]));
      const nextSig = JSON.stringify(next.map(x=>[x.id,x.slot,x.name,x.tagline,x.cta,x.link,x.c1,x.c2,x.bgMode,x.active,Boolean(x.img),Boolean(x.video),x.img?x.img.length:0]));
      this.state.banners = next;
      if(prevSig !== nextSig) changed = true;
    }
    if(Object.prototype.hasOwnProperty.call(map, 'credit_partners') && Array.isArray(map.credit_partners)){
      this._appConfigLoadedKeys.add('credit_partners');
      const next = map.credit_partners.map((p, i)=>this.sbMapCreditPartner({ ...p, sort_order: p.sort_order ?? i }));
      if(JSON.stringify(this.state.creditPartners) !== JSON.stringify(next)) changed = true;
      this.state.creditPartners = next;
    }
    if(Object.prototype.hasOwnProperty.call(map, 'site_settings') && map.site_settings && typeof map.site_settings === 'object' && !Array.isArray(map.site_settings)){
      this._appConfigLoadedKeys.add('site_settings');
      const prev = JSON.stringify(this.state.siteSettings || null);
      this.sbApplySiteSettingsRow(map.site_settings);
      if(JSON.stringify(this.state.siteSettings || null) !== prev) changed = true;
    }
    return changed;
  },
  async refreshAppConfig(force){
    if(!this.isDirectSupabaseReady() || this._appConfigRefreshing) return false;
    const now = Date.now();
    if(!force && this._appConfigFetchedAt && (now - this._appConfigFetchedAt) < 10000) return false;
    this._appConfigRefreshing = true;
    try{
      const map = await this.sbFetchAppConfig();
      if(map){
        this._appConfigFetchedAt = Date.now();
        const changed = this.sbApplyAppConfigMap(map);
        const rawHash = location.hash.replace('#','').replace(/^\//,'');
        const colonIdx = rawHash.indexOf(':');
        const view = (colonIdx >= 0 ? rawHash.slice(0, colonIdx) : rawHash) || 'home';
        const param = colonIdx >= 0 ? decodeURIComponent(rawHash.slice(colonIdx + 1)) : '';
        if(changed){
          if(view === 'home') this.renderHome(true);
          else if(view === 'info') this.renderInfoPage(param);
          else if(view === 'report-info') this.renderSafetyInfo();
          else if(view === 'pro-info') this.renderProInfo();
          else if(view === 'admin' && this.state.adminAuthed && ['bannieres','credit','youtube','site','parametres'].includes(this.state.adminTab)){
            if(!this.state.bnEditorId && !this.state.cpEditorId && !this.state.ytDraft && !this.state.footerPagesDraft){
              this.renderAdmin(this.state.adminTab);
            }
          }
        }
        return true;
      }
    }catch(e){ /* silencieux */ }
    finally { this._appConfigRefreshing = false; }
    return false;
  },
  async sbSaveAppConfig(key, value){
    const res = await this.sbRpc('admin_set_app_config', {
      p_token: this.state.adminToken,
      p_key: key,
      p_value: value
    });
    const row = res?.data?.row;
    const ok = Boolean(res && res.ok && res.data && res.data.ok === true && row && row.key === key);
    if(ok){
      if(!(this._appConfigLoadedKeys instanceof Set)) this._appConfigLoadedKeys = new Set();
      this._appConfigLoadedKeys.add(key);
      this._appConfigFetchedAt = 0;
    }
    return { ok, res, row };
  },
  formatAdminConfigErrorDetail(res){
    const parts = [];
    if(res?.status) parts.push(`HTTP ${res.status}`);
    if(res?.data?.code) parts.push(`Code ${res.data.code}`);
    if(res?.data?.error) parts.push(res.data.error);
    if(res?.data?.message) parts.push(res.data.message);
    if(res?.data?.details) parts.push(res.data.details);
    if(res?.data?.hint) parts.push(res.data.hint);
    return parts.filter(Boolean).join(' — ') || 'Réponse inattendue de Supabase (aucune confirmation reçue).';
  },
  adminConfigErrorHTML(){
    const err = this.state.adminConfigError;
    if(err){
      return `<div id="adminConfigError" role="alert" style="background:#FEF2F2;border:1.5px solid #DC2626;color:#991B1B;border-radius:10px;padding:12px 14px;margin:10px 0 14px;font-size:13px;line-height:1.45;word-break:break-word;">
        <div style="font-weight:800;margin-bottom:4px;">${this.escapeHtml(err.title)}</div>
        ${err.detail ? `<div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;background:#FEE2E2;border-radius:6px;padding:8px 10px;margin:6px 0;white-space:pre-wrap;color:#7F1D1D;">${this.escapeHtml(err.detail)}</div>` : ''}
        ${err.tip ? `<div style="font-size:12.5px;color:#7F1D1D;margin-top:4px;">${this.escapeHtml(err.tip)}</div>` : ''}
      </div>`;
    }
    return `<div id="adminConfigError" role="alert" style="display:none;background:#FEF2F2;border:1.5px solid #DC2626;color:#991B1B;border-radius:10px;padding:12px 14px;margin:10px 0 14px;font-size:13px;line-height:1.45;word-break:break-word;"></div>`;
  },
  setAdminConfigError(title, detail, tip){
    this.state.adminConfigError = {
      title: title || '⛔ Échec de l’enregistrement dans Supabase',
      detail: detail || '',
      tip: tip || ''
    };
    const box = document.getElementById('adminConfigError');
    if(box){
      box.style.display = 'block';
      box.innerHTML = `
        <div style="font-weight:800;margin-bottom:4px;">${this.escapeHtml(this.state.adminConfigError.title)}</div>
        ${this.state.adminConfigError.detail ? `<div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;background:#FEE2E2;border-radius:6px;padding:8px 10px;margin:6px 0;white-space:pre-wrap;color:#7F1D1D;">${this.escapeHtml(this.state.adminConfigError.detail)}</div>` : ''}
        ${this.state.adminConfigError.tip ? `<div style="font-size:12.5px;color:#7F1D1D;margin-top:4px;">${this.escapeHtml(this.state.adminConfigError.tip)}</div>` : ''}
      `;
    }
  },
  clearAdminConfigError(){
    this.state.adminConfigError = null;
    const box = document.getElementById('adminConfigError');
    if(box){
      box.style.display = 'none';
      box.innerHTML = '';
    }
  },
  adminConfigFailureTip(res){
    const raw = JSON.stringify(res?.data || '').toLowerCase();
    if(raw.includes('admin_set_app_config') || raw.includes('app_config') || raw.includes('pgrst202') || raw.includes('pgrst205') || res?.status === 404){
      return "La table public.app_config ou la fonction RPC admin_set_app_config est manquante dans Supabase : exécutez le script SQL supabase/app_config.sql dans l'éditeur SQL de Supabase.";
    }
    if(raw.includes('unauthorized') || res?.status === 401){
      return "Votre session administrateur a expiré — reconnectez-vous à l'Espace Administrateur.";
    }
    if(res?.status === 413 || raw.includes('payload') || raw.includes('too large')){
      return "Le fichier média (vidéo ou image) dépasse la limite de taille autorisée par Supabase. Essayez un fichier plus léger.";
    }
    return "Exécutez le script SQL supabase/app_config.sql dans Supabase puis réessayez.";
  },
  sbMapNotif(n){
    return {
      id: n.id,
      userId: n.user_id,
      fromId: n.from_id,
      fromName: n.from_name || 'Utilisateur',
      adId: n.ad_id,
      adTitle: n.ad_title || '',
      convId: n.conv_id,
      text: n.text || '',
      kind: n.kind === 'contact' ? 'contact' : 'message',
      read: Boolean(n.read),
      ts: n.created_at ? new Date(n.created_at).getTime() : Date.now()
    };
  },
  async sbFetchOwnProfile(userId, fallbackMeta, tokenOverride){
    this._lastProfileError = null;
    const cfg = this.getSupabaseConfig();
    if(!cfg.supabaseUrl || !cfg.supabaseAnonKey || !userId){
      this._lastProfileError = { status: 0, data: { message: 'Configuration Supabase ou identifiant utilisateur manquant.' } };
      return null;
    }
    const token = tokenOverride || this.state.userToken || cfg.supabaseAnonKey;
    const headers = {
      'apikey': cfg.supabaseAnonKey,
      'Authorization': 'Bearer ' + token,
      'Content-Type': 'application/json'
    };
    const parseErr = async (resp)=>{
      const raw = await resp.text().catch(()=>'');
      let parsed = null;
      if(raw){ try{ parsed = JSON.parse(raw); }catch{ parsed = { message: raw }; } }
      return { ok: resp.ok, status: resp.status, data: parsed || { message: resp.statusText || 'Erreur HTTP ' + resp.status } };
    };
    const getRes = await fetch(cfg.supabaseUrl + '/rest/v1/profiles?id=eq.' + encodeURIComponent(userId) + '&select=*', {
      method: 'GET',
      headers,
      cache: 'no-store'
    });
    if(getRes.ok){
      const rows = await getRes.json().catch(()=>null);
      if(Array.isArray(rows) && rows[0]) return rows[0];
    } else {
      this._lastProfileError = await parseErr(getRes);
    }
    if(fallbackMeta){
      const email = String(fallbackMeta.email || '').trim().toLowerCase();
      const name = String(fallbackMeta.name || (email ? email.split('@')[0] : 'Nouvel utilisateur')).trim().slice(0, 120);
      const phone = String(fallbackMeta.phone || '').trim().slice(0, 40);
      const type = fallbackMeta.type === 'pro' ? 'pro' : 'particulier';
      const insRes = await fetch(cfg.supabaseUrl + '/rest/v1/profiles', {
        method: 'POST',
        headers: { ...headers, 'Prefer': 'return=representation' },
        body: JSON.stringify({ id: userId, email: email || null, name, phone, type, role: 'user', blocked: false }),
        cache: 'no-store'
      });
      if(insRes.ok){
        const created = await insRes.json().catch(()=>null);
        if(Array.isArray(created) && created[0]){
          this._lastProfileError = null;
          return created[0];
        }
      } else {
        this._lastProfileError = await parseErr(insRes);
      }
      // Dernier essai en lecture au cas où le trigger vient de créer la ligne
      const retryRes = await fetch(cfg.supabaseUrl + '/rest/v1/profiles?id=eq.' + encodeURIComponent(userId) + '&select=*', {
        method: 'GET',
        headers,
        cache: 'no-store'
      });
      if(retryRes.ok){
        const retryRows = await retryRes.json().catch(()=>null);
        if(Array.isArray(retryRows) && retryRows[0]){
          this._lastProfileError = null;
          return retryRows[0];
        }
      } else if(!this._lastProfileError){
        this._lastProfileError = await parseErr(retryRes);
      }
    }
    return null;
  },
  async sbLoadUserChats(userId){
    if(!userId || !this.state.userToken) return [];
    const filter = `or=(buyer_id.eq.${encodeURIComponent(userId)},seller_id.eq.${encodeURIComponent(userId)})`;
    const convRes = await this.sbRestFetch('/conversations?select=*&' + filter + '&order=updated_at.desc&limit=100', { method:'GET' });
    if(!convRes.ok || !Array.isArray(convRes.data) || !convRes.data.length) return [];
    const convs = convRes.data;
    const convIds = convs.map(c=>c.id).filter(Boolean);
    const inFilter = convIds.map(id=>`"${String(id).replace(/"/g,'')}"`).join(',');
    const msgRes = await this.sbRestFetch('/messages?select=*&conversation_id=in.(' + encodeURIComponent(inFilter) + ')&order=created_at.asc', { method:'GET' });
    const msgs = msgRes.ok && Array.isArray(msgRes.data) ? msgRes.data : [];
    const nameById = new Map((this.state.users||[]).map(p=>[p.id, p.name]));
    const msgsByConv = new Map();
    for(const m of msgs){
      if(!msgsByConv.has(m.conversation_id)) msgsByConv.set(m.conversation_id, []);
      msgsByConv.get(m.conversation_id).push({
        id: m.id,
        from: m.sender_id === userId ? 'me' : 'them',
        senderId: m.sender_id,
        senderName: m.sender_name || nameById.get(m.sender_id) || 'Utilisateur',
        text: m.text,
        time: m.created_at
          ? new Date(m.created_at).toLocaleTimeString('fr-FR', { hour:'2-digit', minute:'2-digit' })
          : ''
      });
    }
    return convs.map(c=>{
      const otherId = c.buyer_id === userId ? c.seller_id : c.buyer_id;
      const otherMsg = (msgsByConv.get(c.id) || []).find(m=>m.senderId === otherId);
      return {
        id: c.id,
        adId: c.ad_id,
        adTitle: c.ad_title || '',
        buyerId: c.buyer_id,
        sellerId: c.seller_id,
        withId: otherId,
        withName: nameById.get(otherId) || (otherMsg ? otherMsg.senderName : 'Utilisateur'),
        messages: msgsByConv.get(c.id) || []
      };
    });
  },
  async loadBackendBootstrap(){
    if(this.isDirectSupabaseReady()){
      this.state.supabaseEnabled = true;
      try{
        const [adsRes, profRes, cfgMap] = await Promise.all([
          this.fetchPublicAdsLite(this.PUBLIC_ADS_LIMIT, false),
          this.sbRestFetch('/public_profiles?select=id,name,phone,type,shop_desc,vitrine_pack_on,vitrine_shares&limit=100', { method:'GET' }, false),
          this.sbFetchAppConfig()
        ]);
        if(adsRes.ok && Array.isArray(adsRes.data)){
          this.state.ads = adsRes.data.map(a=>this.sbMapAd(a));
          this.state.adsLoading = false;
          this.state.adsLoaded = true;
          this.state.adsFromCache = false;
          this.saveAdsToCache(this.state.ads);
          this.checkSearchAlerts(true);
        } else {
          this.state.adsLoading = false;
        }
        if(profRes.ok && Array.isArray(profRes.data)){
          this.state.users = profRes.data.map(p=>({
            id: p.id,
            name: p.name || 'Utilisateur',
            phone: p.phone || '',
            email: '',
            type: p.type === 'pro' ? 'pro' : 'particulier',
            role: 'user',
            blocked: false,
            shopDesc: p.shop_desc || '',
            vitrinePackOn: p.vitrine_pack_on !== false,
            vitrineShares: Number(p.vitrine_shares || 0)
          }));
        }
        const loadedKeys = this._appConfigLoadedKeys instanceof Set ? this._appConfigLoadedKeys : new Set();
        if(cfgMap){
          this.sbApplyAppConfigMap(cfgMap);
          this._appConfigFetchedAt = Date.now();
        }
        const missing = [];
        if(!cfgMap || !Object.prototype.hasOwnProperty.call(cfgMap, 'banners')){
          missing.push(this.sbFetchBanners(false).then(list=>{
            if(Array.isArray(list) && list.length && !loadedKeys.has('banners')) this.state.banners = list;
          }).catch(()=>{}));
        }
        if(!cfgMap || !Object.prototype.hasOwnProperty.call(cfgMap, 'credit_partners')){
          missing.push(this.sbFetchCreditPartners(false).then(list=>{
            if(Array.isArray(list) && list.length && !loadedKeys.has('credit_partners')) this.state.creditPartners = list;
          }).catch(()=>{}));
        }
        if(!cfgMap || !Object.prototype.hasOwnProperty.call(cfgMap, 'site_settings')){
          missing.push(this.sbRestFetch('/site_settings?id=eq.default&select=*', { method:'GET' }, false).then(setRes=>{
            if(setRes.ok && Array.isArray(setRes.data) && setRes.data[0] && !loadedKeys.has('site_settings')){
              this.sbApplySiteSettingsRow(setRes.data[0]);
            }
          }).catch(()=>{}));
        }
        missing.push(this.loadPubBanners(true).catch(()=>{}));
        if(missing.length) await Promise.all(missing);
        this._publicAdsFetchedAt = Date.now();
        this.route();
      }catch(e){
        this.state.adsLoading = false;
        if(!this.state.adsLoaded && !this.state.ads.length){
          this.route();
        }
      }
      return;
    }
    try{
      const cfgRes = await fetch('/api/config', { cache:'no-store' });
      const cfg = await cfgRes.json();
      if(!cfg || !cfg.ok || !cfg.supabaseConfigured){
        this.state.supabaseEnabled = false;
        this.state.adsLoading = false;
        this.route();
        return;
      }
      this.state.supabaseEnabled = true;
      const bootRes = await fetch('/api/bootstrap', { headers: this.authHeaders(false), cache:'no-store' });
      const boot = await bootRes.json();
      if(boot && boot.ok && boot.mode === 'supabase'){
        if(Array.isArray(boot.ads)){
          this.state.ads = boot.ads.slice(0, this.PUBLIC_ADS_LIMIT);
          this.state.adsLoaded = true;
          this.state.adsFromCache = false;
          this.saveAdsToCache(this.state.ads);
        }
        this.state.adsLoading = false;
        if(Array.isArray(boot.users)) this.state.users = boot.users;
        if(Array.isArray(boot.banners) && boot.banners.length) this.state.banners = boot.banners;
        if(Array.isArray(boot.creditPartners) && boot.creditPartners.length) this.state.creditPartners = boot.creditPartners;
        if(boot.siteSettings){
          this.state.siteSettings = {
            ...this.FALLBACK_SITE,
            ...boot.siteSettings,
            social: { ...this.FALLBACK_SITE.social, ...(boot.siteSettings.social||{}) },
            videoBanner: { ...this.FALLBACK_SITE.videoBanner, ...(boot.siteSettings.videoBanner||{}) }
          };
          this.applySiteSettings();
        }
        this.route();
      } else {
        this.state.adsLoading = false;
        this.route();
      }
    }catch(e){
      this.state.adsLoading = false;
      this.route();
    }
  },
  async loadUserSessionData(){
    if(!this.state.supabaseEnabled || !this.state.userToken) return;
    if(this.isDirectSupabaseReady()){
      const me = this.state.currentUser;
      try{
        const [favRes, adsRes, chats] = await Promise.all([
          me?.id ? this.sbRestFetch('/favorites?select=ad_id&user_id=eq.' + encodeURIComponent(me.id), { method:'GET' }) : Promise.resolve({ ok:false }),
          this.sbRestFetch('/ads?select=*&order=created_at.desc&limit=200', { method:'GET' }),
          me?.id ? this.sbLoadUserChats(me.id) : Promise.resolve([])
        ]);
        if(favRes.ok && Array.isArray(favRes.data)){
          this.state.favorites = new Set(favRes.data.map(r=>r.ad_id));
          this.refreshFavCount();
        }
        if(adsRes.ok && Array.isArray(adsRes.data)){
          this.state.ads = adsRes.data.map(a=>this.sbMapAd(a));
          this.checkSearchAlerts(true);
        }
        if(Array.isArray(chats)) this.state.chats = chats;
      }catch(e){ /* silencieux */ }
      return;
    }
    const headers = this.authHeaders(false);
    try{
      const [favRes, chatRes, adsRes] = await Promise.all([
        fetch('/api/favorites', { headers, cache:'no-store' }),
        fetch('/api/chats', { headers, cache:'no-store' }),
        fetch('/api/ads', { headers, cache:'no-store' })
      ]);
      const favData = await favRes.json().catch(()=>null);
      if(favData && favData.ok && Array.isArray(favData.favorites)){
        this.state.favorites = new Set(favData.favorites);
        this.refreshFavCount();
      }
      const chatData = await chatRes.json().catch(()=>null);
      if(chatData && chatData.ok && Array.isArray(chatData.chats)){
        this.state.chats = chatData.chats;
      }
      const adsData = await adsRes.json().catch(()=>null);
      if(adsData && adsData.ok && Array.isArray(adsData.ads)){
        this.state.ads = adsData.ads;
      }
    }catch(e){ /* silencieux */ }
  },
  async loadAdminOverview(){
    if(!this.state.adminToken || !this.isDirectSupabaseReady()) return false;
    try{
      const [res, cfgMap] = await Promise.all([
        this.sbRpc('admin_get_overview', { p_token: this.state.adminToken }),
        this.sbFetchAppConfig().catch(()=>null)
      ]);
      if(!res.ok || !res.data || res.data.ok === false){
        if(this.isAdminRpcUnauthorized(res)){
          this.state.adminToken = null;
          this.state.adminAuthed = false;
        }
        return false;
      }
      const d = res.data;
      const mappedUsers = Array.isArray(d.users)
        ? d.users.map(p=>this.sbMapProfile(p))
        : this.state.users;
      if(Array.isArray(d.users)) this.state.users = mappedUsers;
      if(Array.isArray(d.ads)) this.state.ads = d.ads.map(a=>this.sbMapAd(a));
      if(Array.isArray(d.reports)){
        this.state.reports = d.reports.map(r=>({
          id: r.id,
          adId: r.ad_id,
          reason: r.reason,
          message: r.message,
          reporterName: r.reporter_name,
          createdAt: r.created_at ? new Date(r.created_at).getTime() : Date.now(),
          resolved: Boolean(r.resolved)
        }));
      }
      if(cfgMap){
        this.sbApplyAppConfigMap(cfgMap);
        this._appConfigFetchedAt = Date.now();
      }
      const hasBannersCfg = cfgMap && Object.prototype.hasOwnProperty.call(cfgMap, 'banners');
      const hasCreditCfg = cfgMap && Object.prototype.hasOwnProperty.call(cfgMap, 'credit_partners');
      const hasSiteCfg = cfgMap && Object.prototype.hasOwnProperty.call(cfgMap, 'site_settings');
      if(!hasBannersCfg && Array.isArray(d.banners)) this.state.banners = d.banners.map(b=>this.sbMapBanner(b));
      if(!hasCreditCfg && Array.isArray(d.credit_partners)) this.state.creditPartners = d.credit_partners.map(p=>this.sbMapCreditPartner(p));
      if(!hasSiteCfg && d.site_settings) this.sbApplySiteSettingsRow(d.site_settings);
      if(Array.isArray(d.conversations)){
        const nameById = new Map((mappedUsers||[]).map(p=>[p.id, p.name]));
        const msgsByConv = new Map();
        for(const m of (Array.isArray(d.messages) ? d.messages : [])){
          if(!msgsByConv.has(m.conversation_id)) msgsByConv.set(m.conversation_id, []);
          msgsByConv.get(m.conversation_id).push({
            id: m.id,
            from: 'them',
            senderId: m.sender_id,
            senderName: m.sender_name || nameById.get(m.sender_id) || 'Utilisateur',
            text: m.text,
            time: m.created_at
              ? new Date(m.created_at).toLocaleTimeString('fr-FR', { hour:'2-digit', minute:'2-digit' })
              : ''
          });
        }
        this.state.chats = d.conversations.map(c=>({
          id: c.id,
          adId: c.ad_id,
          adTitle: c.ad_title || '',
          buyerId: c.buyer_id,
          sellerId: c.seller_id,
          withId: c.seller_id,
          withName: `${nameById.get(c.buyer_id) || 'Acheteur'} ↔ ${nameById.get(c.seller_id) || 'Vendeur'}`,
          messages: msgsByConv.get(c.id) || []
        }));
      }
      this._adminOverviewFetchedAt = Date.now();
      return true;
    }catch(e){ return false; }
  },
  async refreshAdminAds(manual){
    if(!this.isDirectSupabaseReady() || !this.state.adminToken) return;
    if(this._adminAdsRefreshing) return;
    const now = Date.now();
    if(!manual && this._adminOverviewFetchedAt && (now - this._adminOverviewFetchedAt) < 15000) return;
    this._adminAdsRefreshing = true;
    const btn = document.getElementById('btnRefreshAdminAds');
    if(btn){ btn.disabled = true; btn.textContent = '⏳ Actualisation...'; }
    try{
      const ok = await this.loadAdminOverview();
      if(ok){
        if(manual) this.toast('✅ Annonces actualisées depuis Supabase.');
        const currentView = (location.hash.replace('#','').replace(/^\//,'').split(':')[0] || 'home');
        if(currentView === 'admin' || currentView === 'moderation'){
          this.renderAdmin(this.state.adminTab || 'annonces');
        }
      } else if(!this.state.adminAuthed){
        this.toast('Session expirée — reconnectez-vous à votre espace admin.');
        this.renderAdminLogin();
      } else if(manual){
        this.toast("⚠️ Impossible d'actualiser les annonces depuis Supabase.");
      }
    } finally {
      this._adminAdsRefreshing = false;
      const btnAfter = document.getElementById('btnRefreshAdminAds');
      if(btnAfter){ btnAfter.disabled = false; btnAfter.textContent = '🔄 Actualiser depuis Supabase'; }
    }
  },

  route(){
    const hash = (location.hash.replace('#','') || 'home').replace(/^\//,'');
    const [view, param] = hash.split(':');
    window.scrollTo(0,0);
    // La zone bannières partenaires et le bloc SEO d'accueil ne sont affichés que sur l'accueil
    const isHomeView = (!view || view==='home' || !['listings','ad','post','account','favoris','chat','vitrine','moderation','admin','pro-info','report-info','info'].includes(view));
    const zone = document.getElementById('bannerZone');
    if(zone) zone.style.display = (view==='home') ? '' : 'none';
    const seoBlock = document.getElementById('seoHomeBlock');
    if(seoBlock) seoBlock.classList.toggle('hidden', !isHomeView);
    if(view !== 'ad') this.resetDefaultSEO();
    switch(view){
      case 'home': this.renderHome(); break;
      case 'listings': this.renderListings(); break;
      case 'ad': this.renderAdDetail(param); break;
      case 'post': this.renderPostForm(); break;
      case 'account': this.renderAccount(param||'annonces'); break;
      case 'favoris': this.renderFavoris(); break;
      case 'chat': this.renderChat(param); break;
      case 'vitrine': this.renderVitrine(param); break;
      case 'moderation': this.renderAdmin('annonces'); break;
      case 'admin': this.renderAdmin(param||'overview'); break;
      case 'pro-info': if(this.isDirectSupabaseReady()) this.refreshAppConfig(false); this.renderProInfo(); break;
      case 'report-info': if(this.isDirectSupabaseReady()) this.refreshAppConfig(false); this.renderSafetyInfo(); break;
      case 'info': if(this.isDirectSupabaseReady()) this.refreshAppConfig(false); this.renderInfoPage(param); break;
      default: this.renderHome();
    }
    // L'assistante reste disponible partout sauf dans l'espace administrateur
    const estAdmin = (view==='admin' || view==='moderation');
    const fab = document.getElementById('aiFab');
    if(fab) fab.style.display = estAdmin ? 'none' : '';
    if(estAdmin && !document.getElementById('aiPanel')?.hidden) this.aiToggle(false);
  },

  go(view, param){
    const target = param ? `${view}:${param}` : view;
    if(location.hash.replace('#','') === target){ this.route(); }
    else { location.hash = target; }
  },

  /* ---------- UTILITAIRES ---------- */
  DEFAULT_SEO_TITLE: 'Airbubess | Site de petites annonces gratuit au Sénégal (Dakar, Thiès, Mbour...)',
  DEFAULT_SEO_DESC: 'Publiez et consultez des petites annonces gratuites au Sénégal sur Airbubess : voitures, immobilier, téléphones, emploi, services et mode à Dakar, Thiès, Saint-Louis et partout au Sénégal. Contact direct WhatsApp.',
  setMetaTag(attr, key, content){
    try{
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if(!el){
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', String(content || ''));
    }catch(_){}
  },
  resetDefaultSEO(){
    document.title = this.DEFAULT_SEO_TITLE;
    this.setMetaTag('name', 'description', this.DEFAULT_SEO_DESC);
    this.setMetaTag('property', 'og:title', this.DEFAULT_SEO_TITLE);
    this.setMetaTag('property', 'og:description', this.DEFAULT_SEO_DESC);
    this.setMetaTag('property', 'og:image', 'https://airbubess.vercel.app/og-image.png');
    const oldLd = document.getElementById('adJsonLd');
    if(oldLd) oldLd.remove();
  },
  updateAdSEO(ad){
    if(!ad) return;
    const titlePart = String(ad.title || 'Annonce').trim();
    const cityPart = String(ad.ville || ad.region || '').trim();
    const pageTitle = cityPart
      ? `${titlePart} - ${cityPart} | Airbubess Sénégal`
      : `${titlePart} | Airbubess Sénégal`;
    const desc = String(ad.description || '').replace(/\s+/g, ' ').trim().slice(0, 160)
      || `${titlePart}${cityPart ? ' à ' + cityPart : ''} sur Airbubess Sénégal.`;
    const httpImages = (Array.isArray(ad.photos) ? ad.photos : [])
      .filter(p => typeof p === 'string' && /^https?:\/\//i.test(p));
    const ogImg = httpImages[0] || 'https://airbubess.vercel.app/og-image.png';

    document.title = pageTitle;
    this.setMetaTag('name', 'description', desc);
    this.setMetaTag('property', 'og:title', pageTitle);
    this.setMetaTag('property', 'og:description', desc);
    this.setMetaTag('property', 'og:image', ogImg);

    const isExpired = this.isAdExpired(ad);
    const cat = this.catById(ad.category);
    const etatLow = String(ad.etat || '').toLowerCase();
    const itemCondition = etatLow.includes('neuf')
      ? 'https://schema.org/NewCondition'
      : (etatLow ? 'https://schema.org/UsedCondition' : undefined);
    const priceVal = ad.gratuit ? 0 : Math.max(0, Number(ad.price || 0));
    const shareUrl = `${window.location.origin}${window.location.pathname}#ad:${encodeURIComponent(ad.id)}`;

    const ld = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: titlePart,
      description: String(ad.description || titlePart).trim().slice(0, 1000),
      image: httpImages.length ? httpImages : ['https://airbubess.vercel.app/og-image.png'],
      sku: String(ad.id),
      category: cat ? cat.name : (ad.category || undefined),
      offers: {
        '@type': 'Offer',
        url: shareUrl,
        priceCurrency: 'XOF',
        price: String(priceVal),
        availability: isExpired ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
        ...(itemCondition ? { itemCondition } : {}),
        areaServed: {
          '@type': 'City',
          name: cityPart || 'Sénégal'
        }
      }
    };
    try{
      let script = document.getElementById('adJsonLd');
      if(!script){
        script = document.createElement('script');
        script.id = 'adJsonLd';
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(ld).replace(/</g, '\\u003c');
    }catch(_){}
  },
  fmtPrice(n){ return new Intl.NumberFormat('fr-FR').format(n) + ' FCFA'; },
  SUR_DEVIS_DEFAULT_CATEGORIES: ['services', 'emploi'],
  isSurDevisDefaultCategory(categoryId){
    return this.SUR_DEVIS_DEFAULT_CATEGORIES.includes(String(categoryId || '').toLowerCase());
  },
  isAdSurDevis(ad){
    if(!ad || ad.gratuit) return false;
    const attrs = (ad.attrs && typeof ad.attrs === 'object') ? ad.attrs : {};
    const explicit = Boolean(ad.surDevis || ad.sur_devis || attrs.surDevis || attrs.prixSurDevis);
    const priceNum = (ad.price === null || ad.price === undefined || ad.price === '') ? 0 : Number(ad.price);
    const isZero = !Number.isFinite(priceNum) || priceNum <= 0;
    if(explicit && isZero) return true;
    if(isZero && (ad._partial || this.isSurDevisDefaultCategory(ad.category))) return true;
    return false;
  },
  formatAdPrice(ad){
    if(!ad) return this.fmtPrice(0);
    if(ad.gratuit) return 'Gratuit';
    if(this.isAdSurDevis(ad)) return 'Sur devis';
    return this.fmtPrice(Number(ad.price || 0));
  },
  timeAgo(ts){
    const diff = Math.floor((Date.now()-ts)/86400000);
    if(diff<=0) return "Aujourd'hui";
    if(diff===1) return "Hier";
    return `il y a ${diff} jours`;
  },
  AD_MAX_AGE_DAYS: 60,
  AD_MAX_AGE_MS: 60 * 24 * 60 * 60 * 1000,
  SEARCH_ALERTS_KEY: 'airbubess_search_alerts_v1',
  SEARCH_ALERT_NOTIFS_KEY: 'airbubess_search_alert_notifs_v1',
  isAdExpired(ad){
    if(!ad || ad.status !== 'Validee') return false;
    const created = Number(ad.createdAt || 0);
    if(!created) return false;
    return (Date.now() - created) >= this.AD_MAX_AGE_MS;
  },
  isPublicAd(ad){
    return Boolean(ad && ad.status === 'Validee' && !this.isAdExpired(ad));
  },
  adDaysLeft(ad){
    if(!ad || !ad.createdAt) return this.AD_MAX_AGE_DAYS;
    const rem = this.AD_MAX_AGE_MS - (Date.now() - Number(ad.createdAt));
    return Math.max(0, Math.ceil(rem / 86400000));
  },
  statusLabel(s){ return {En_attente:'En attente', Validee:'Validée', Refusee:'Refusée', Archivee:'Archivée (+60j)'}[s] || s; },
  async renewAd(adId, fromAdmin){
    const ad = this.state.ads.find(a=>a.id===adId);
    if(!ad) return;
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    if(this.isDirectSupabaseReady()){
      if(fromAdmin){
        if(!this.state.adminToken){
          this.state.adminAuthed = false;
          this.toast('Session expirée — reconnectez-vous à votre espace admin.');
          this.renderAdminLogin();
          return;
        }
        try{
          const res = await this.sbRpc('admin_update_ad', {
            p_token: this.state.adminToken,
            p_ad_id: adId,
            p_payload: { renew: true, created_at: nowIso, status: ad.status === 'Validee' ? 'Validee' : ad.status }
          });
          if(!res.ok || !res.data?.ok){
            if(!this.handleAdminRpcUnauthorized(res)) this.adminRpcErrorToast(res, 'Renouvellement impossible dans Supabase');
            return;
          }
          const returnedTs = res.data?.ad?.created_at ? new Date(res.data.ad.created_at).getTime() : 0;
          let renewedPersisted = returnedTs && (nowMs - returnedTs) < 86400000;
          // Repli si la RPC Supabase n'a pas encore été mise à jour avec le paramètre renew
          if(!renewedPersisted && this.state.userToken){
            const patchRes = await this.sbRestFetch('/ads?id=eq.' + encodeURIComponent(adId), {
              method: 'PATCH',
              headers: { 'Prefer': 'return=representation' },
              body: JSON.stringify({ created_at: nowIso })
            }).catch(()=>null);
            if(patchRes && patchRes.ok && Array.isArray(patchRes.data) && patchRes.data[0]){
              const pTs = patchRes.data[0].created_at ? new Date(patchRes.data[0].created_at).getTime() : 0;
              if(pTs && (nowMs - pTs) < 86400000) renewedPersisted = true;
            }
          }
          if(!renewedPersisted){
            this.toast('⚠️ Exécutez la mise à jour SQL de admin_update_ad dans Supabase pour persister le renouvellement.');
            return;
          }
        }catch(_){
          this.toast('Erreur réseau lors du renouvellement — réessayez.');
          return;
        }
      } else {
        if(!this.state.userToken){
          this.toast('Connectez-vous pour renouveler votre annonce.');
          this.openLoginModal(()=>this.renewAd(adId, false));
          return;
        }
        try{
          const res = await this.sbRestFetch('/ads?id=eq.' + encodeURIComponent(adId), {
            method: 'PATCH',
            headers: { 'Prefer': 'return=representation' },
            body: JSON.stringify({ created_at: nowIso })
          });
          if(!res.ok){
            this.toast('⛔ Impossible de renouveler cette annonce dans Supabase.');
            return;
          }
        }catch(_){
          this.toast('Erreur réseau lors du renouvellement — réessayez.');
          return;
        }
      }
      this._publicAdsFetchedAt = 0;
    }
    ad.createdAt = nowMs;
    this.checkSearchAlerts(true);
    this.toast('🔄 Annonce renouvelée et remise en ligne pour 60 jours !');
    if(fromAdmin){
      this.renderAdmin('annonces');
    } else {
      const currentView = (location.hash.replace('#','').replace(/^\//,'').split(':')[0] || 'home');
      if(currentView === 'ad') this.renderAdDetail(adId);
      else this.renderAccount('annonces');
    }
  },
  loadSearchAlerts(){
    try{
      const rawAlerts = localStorage.getItem(this.SEARCH_ALERTS_KEY);
      const rawNotifs = localStorage.getItem(this.SEARCH_ALERT_NOTIFS_KEY);
      this.state.searchAlerts = rawAlerts ? (JSON.parse(rawAlerts) || []) : [];
      this.state.searchAlertNotifs = rawNotifs ? (JSON.parse(rawNotifs) || []) : [];
      if(!Array.isArray(this.state.searchAlerts)) this.state.searchAlerts = [];
      if(!Array.isArray(this.state.searchAlertNotifs)) this.state.searchAlertNotifs = [];
    }catch(_){
      this.state.searchAlerts = [];
      this.state.searchAlertNotifs = [];
    }
  },
  saveSearchAlerts(){
    try{ localStorage.setItem(this.SEARCH_ALERTS_KEY, JSON.stringify(this.state.searchAlerts.slice(0, 25))); }catch(_){}
  },
  saveSearchAlertNotifs(){
    try{ localStorage.setItem(this.SEARCH_ALERT_NOTIFS_KEY, JSON.stringify(this.state.searchAlertNotifs.slice(0, 40))); }catch(_){}
  },
  adMatchesCriteria(ad, f){
    if(!this.isPublicAd(ad) || !f) return false;
    if(f.category && ad.category !== f.category) return false;
    if(f.subcategory && ad.subcategory !== f.subcategory) return false;
    if(f.region && ad.region !== f.region) return false;
    if(f.ville && ad.ville !== f.ville) return false;
    if(f.quartier && ad.quartier !== f.quartier) return false;
    if(f.minPrice && Number(ad.price || 0) < Number(f.minPrice)) return false;
    if(f.maxPrice && Number(ad.price || 0) > Number(f.maxPrice)) return false;
    if(f.gratuitOnly && !ad.gratuit) return false;
    if(f.query){
      const q = this.aiNormalizeText(f.query);
      const hay = this.aiNormalizeText(`${ad.title || ''} ${ad.description || ''}`);
      if(q && !hay.includes(q)) return false;
    }
    return true;
  },
  describeSearchCriteria(f){
    const parts = [];
    if(f.query) parts.push(`« ${f.query} »`);
    if(f.category){
      const c = this.catById(f.category);
      const s = f.subcategory ? this.subById(f.category, f.subcategory) : null;
      parts.push(c ? (s ? `${c.name} › ${s.name}` : c.name) : f.category);
    }
    const loc = [f.quartier, f.ville, f.region].filter(Boolean).join(', ');
    if(loc) parts.push(loc);
    if(f.gratuitOnly) parts.push('Gratuit');
    else if(f.minPrice || f.maxPrice){
      if(f.minPrice && f.maxPrice) parts.push(`${Number(f.minPrice).toLocaleString('fr-FR')}–${Number(f.maxPrice).toLocaleString('fr-FR')} FCFA`);
      else if(f.minPrice) parts.push(`Dès ${Number(f.minPrice).toLocaleString('fr-FR')} FCFA`);
      else parts.push(`Max ${Number(f.maxPrice).toLocaleString('fr-FR')} FCFA`);
    }
    return parts.length ? parts.join(' · ') : 'Toutes les nouvelles annonces';
  },
  createSearchAlert(){
    const inp = document.getElementById('listingsSearchInput');
    if(inp) this.state.filters.query = inp.value.trim();
    const minEl = document.getElementById('fMin');
    const maxEl = document.getElementById('fMax');
    if(minEl) this.state.filters.minPrice = minEl.value.trim();
    if(maxEl) this.state.filters.maxPrice = maxEl.value.trim();

    const f = this.state.filters;
    const criteria = {
      category: f.category || null,
      subcategory: f.subcategory || null,
      region: f.region || null,
      ville: f.ville || null,
      quartier: f.quartier || null,
      minPrice: f.minPrice || '',
      maxPrice: f.maxPrice || '',
      query: String(f.query || '').trim(),
      gratuitOnly: Boolean(f.gratuitOnly)
    };
    const sig = JSON.stringify(criteria);
    if(this.state.searchAlerts.some(a => JSON.stringify(a.filters) === sig)){
      this.toast('🔔 Cette alerte de recherche existe déjà dans vos Alertes.');
      return;
    }
    const label = this.describeSearchCriteria(criteria);
    const currentMatches = this.state.ads.filter(a => this.adMatchesCriteria(a, criteria)).map(a => String(a.id));
    this.state.searchAlerts.unshift({
      id: this.uid('alrt'),
      label,
      filters: criteria,
      createdAt: Date.now(),
      seenAdIds: currentMatches.slice(0, 300)
    });
    this.saveSearchAlerts();
    this.updateNotifBadge();
    this.toast(`🔔 Alerte créée pour « ${label} » — vous serez averti dès qu'une nouvelle annonce correspond !`, 4500);
  },
  deleteSearchAlert(alertId){
    this.state.searchAlerts = this.state.searchAlerts.filter(a => a.id !== alertId);
    this.state.searchAlertNotifs = this.state.searchAlertNotifs.filter(n => n.alertId !== alertId);
    this.saveSearchAlerts();
    this.saveSearchAlertNotifs();
    this.updateNotifBadge();
    this.toast('Alerte de recherche supprimée.');
    this.openNotifPanel();
  },
  openSavedSearchAlert(alertId){
    const alrt = this.state.searchAlerts.find(a => a.id === alertId);
    if(!alrt) return;
    this.state.filters = { ...alrt.filters, sort: 'recent' };
    this.closeModal();
    this.go('listings');
  },
  openSearchAlertAd(notifId, adId){
    const n = this.state.searchAlertNotifs.find(x => x.id === notifId);
    if(n){
      n.read = true;
      this.saveSearchAlertNotifs();
      this.updateNotifBadge();
    }
    this.closeModal();
    this.go('ad', adId);
  },
  markAllSearchAlertsRead(){
    let changed = false;
    this.state.searchAlertNotifs.forEach(n => {
      if(!n.read){ n.read = true; changed = true; }
    });
    if(changed){
      this.saveSearchAlertNotifs();
      this.updateNotifBadge();
    }
  },
  checkSearchAlerts(notifyUser){
    const alerts = this.state.searchAlerts;
    if(!Array.isArray(alerts) || !alerts.length) return;
    let totalNew = 0;
    let alertsChanged = false;
    let notifsChanged = false;
    let lastLabel = '';
    alerts.forEach(alrt => {
      if(!Array.isArray(alrt.seenAdIds)) alrt.seenAdIds = [];
      const seen = new Set(alrt.seenAdIds.map(String));
      const matches = this.state.ads.filter(a => this.adMatchesCriteria(a, alrt.filters));
      matches.forEach(ad => {
        const sid = String(ad.id);
        if(seen.has(sid)) return;
        seen.add(sid);
        alrt.seenAdIds.push(sid);
        if(alrt.seenAdIds.length > 400) alrt.seenAdIds = alrt.seenAdIds.slice(-400);
        alertsChanged = true;
        this.state.searchAlertNotifs.unshift({
          id: this.uid('an'),
          alertId: alrt.id,
          alertLabel: alrt.label,
          adId: ad.id,
          adTitle: ad.title,
          adPrice: ad.price,
          adGratuit: Boolean(ad.gratuit),
          adLoc: [ad.quartier, ad.ville].filter(Boolean).join(', '),
          ts: Date.now(),
          read: false
        });
        notifsChanged = true;
        totalNew++;
        lastLabel = alrt.label;
      });
    });
    if(alertsChanged) this.saveSearchAlerts();
    if(notifsChanged){
      this.state.searchAlertNotifs = this.state.searchAlertNotifs.slice(0, 40);
      this.saveSearchAlertNotifs();
      this.updateNotifBadge();
      if(notifyUser && totalNew > 0){
        const msg = totalNew === 1
          ? `🔔 1 nouvelle annonce correspond à votre alerte « ${lastLabel} » !`
          : `🔔 ${totalNew} nouvelles annonces correspondent à vos alertes !`;
        this.toast(msg, 5000);
        try{
          if(('Notification' in window) && Notification.permission === 'granted'){
            const n = new Notification('Airbubess · Alerte recherche', { body: msg });
            n.onclick = ()=>{ window.focus(); this.openNotifPanel(); };
          }
        }catch(_){}
      }
    }
  },
  userById(id){ return this.state.users.find(u=>u.id===id); },
  SUBCATEGORY_ALIASES: {
    'appartements-vente': 'appartements',
    'maisons-vente': 'maisons-villas',
    'location-immobilier': 'locations-meublees',
    'location-voitures': 'location-vehicules',
    'vetements': 'vetements-homme',
    'jeux-videos': 'consoles-jeux',
    'chiens-chats': 'chiens',
    'volailles-betail': 'oiseaux-volailles',
    'recoltes': 'produits-agricoles',
    'hotels-auberges': 'hotels-auberges-residences',
    'residences-appart-hotels': 'hotels-auberges-residences',
    'restaurants-maquis': 'restaurants-cafes-traiteurs',
    'cafes-salons-the': 'restaurants-cafes-traiteurs',
    'fast-food-livraison': 'restaurants-cafes-traiteurs',
    'traiteur-evenements': 'restaurants-cafes-traiteurs',
    'credit-immo-auto': 'credit-finance-assurance',
    'credit-pro-entreprise': 'credit-finance-assurance',
    'assurance-auto-sante-hab': 'credit-finance-assurance',
    'conseil-financier-invest': 'credit-finance-assurance'
  },
  isFinanceAd(categoryId, subcategoryId){
    return categoryId === 'finance-assurance' || subcategoryId === 'credit-finance-assurance' || subcategoryId === 'comptabilite-gestion';
  },
  catById(id){ return CATEGORIES.find(c=>c.id===id); },
  subById(catId, subId){
    const c = this.catById(catId);
    if(!c) return null;
    const direct = c.subs.find(s=>s.id===subId);
    if(direct) return direct;
    const alias = this.SUBCATEGORY_ALIASES[subId];
    return alias ? c.subs.find(s=>s.id===alias) || null : null;
  },
  uid(prefix){ return prefix + '_' + Math.random().toString(36).slice(2,9); },
  escapeHtml(str){ return (str||'').replace(/[&<>"']/g, m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); },

  toast(msg, ms){
    const wrap = document.getElementById('toastWrap');
    const t = document.createElement('div');
    t.className = 'toast'; t.textContent = msg;
    wrap.appendChild(t);
    setTimeout(()=>{ t.style.opacity='0'; t.style.transition='opacity .3s'; setTimeout(()=>t.remove(),300); }, ms||3200);
  },

  closeModal(){ document.getElementById('modalRoot').innerHTML=''; },
  openModal(html){ document.getElementById('modalRoot').innerHTML = `<div class="overlay" onclick="if(event.target===this) App.closeModal()"><div class="modal">${html}</div></div>`; },

  /* ---------- NAV CATÉGORIES + BANNIÈRE PERFORMANCE ---------- */
  renderCatNav(){
    const navEl = document.getElementById('catNav');
    if(!navEl) return;
    navEl.innerHTML = CATEGORIES.map(c=>
      `<a onclick="App.filterAndGo('${c.id}')">${c.icon} ${c.name}</a>`
    ).join('');
    const track = document.getElementById('catNavTrack');
    if(track && !this._catNavBound){
      this._catNavBound = true;
      track.addEventListener('scroll', ()=>this.updateCatNavArrows(), { passive:true });
      window.addEventListener('resize', ()=>this.updateCatNavArrows(), { passive:true });
    }
    requestAnimationFrame(()=>this.updateCatNavArrows());
    setTimeout(()=>this.updateCatNavArrows(), 200);
  },
  scrollCatNav(dir){
    const track = document.getElementById('catNavTrack');
    if(!track) return;
    const step = Math.max(220, Math.round(track.clientWidth * 0.65));
    track.scrollBy({ left: dir * step, behavior:'smooth' });
  },
  updateCatNavArrows(){
    const track = document.getElementById('catNavTrack');
    const prevBtn = document.getElementById('catScrollPrev');
    const nextBtn = document.getElementById('catScrollNext');
    if(!track || !prevBtn || !nextBtn) return;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    prevBtn.classList.toggle('hidden', track.scrollLeft <= 4 || maxScroll <= 4);
    nextBtn.classList.toggle('hidden', maxScroll <= 4 || track.scrollLeft >= maxScroll - 4);
  },
  filterAndGo(catId){
    this.state.filters = { category:catId, subcategory:null, region:null, ville:null, quartier:null, minPrice:'', maxPrice:'', sort:'recent', query:'', gratuitOnly:false };
    this.go('listings');
  },
  populateRegionSelect(sel, withAll){
    if(!sel) return;
    sel.innerHTML = (withAll ? '<option value="">Tout le Sénégal</option>' : '') +
      Object.keys(REGIONS).map(r=>`<option value="${this.escapeHtml(r)}">${this.escapeHtml(r)}</option>`).join('');
  },
  onHeaderRegionChange(region){
    const villeSel = document.getElementById('searchVille');
    if(!villeSel) return;
    const regObj = region && REGIONS[region] ? REGIONS[region] : null;
    const villes = regObj && regObj.villes ? Object.keys(regObj.villes) : [];
    if(!villes.length){
      villeSel.innerHTML = '';
      villeSel.classList.add('hidden');
      return;
    }
    villeSel.innerHTML = '<option value="">Toutes les villes</option>' +
      villes.map(v=>`<option value="${this.escapeHtml(v)}">${this.escapeHtml(v)}</option>`).join('');
    villeSel.classList.remove('hidden');
  },
  /* ---------- BANNIÈRES PUB PARTENAIRES (connectées à Supabase public.banners) ---------- */
  sanitizeBannerUrl(raw){
    const s = String(raw || '').trim();
    if(!s) return '';
    return /^(https?:\/\/|mailto:|tel:)/i.test(s) ? s : '';
  },
  sanitizeBannerImageUrl(raw){
    const s = String(raw || '').trim();
    if(!s) return '';
    return /^(https?:\/\/|data:image\/)/i.test(s) ? s : '';
  },
  getAirbubessWhatsAppUrl(message){
    const text = encodeURIComponent(message || "Bonjour Airbubess, je souhaite réserver une bannière publicitaire sur la page d'accueil.");
    const st = this.state.siteSettings || this.FALLBACK_SITE || {};
    const waCfg = String(st.social && st.social.whatsapp ? st.social.whatsapp : '').trim();
    if(waCfg){
      if(/^https?:\/\/(wa\.me|api\.whatsapp\.com)/i.test(waCfg)){
        const sep = waCfg.includes('?') ? '&' : '?';
        return waCfg.includes('text=') ? waCfg : `${waCfg}${sep}text=${text}`;
      }
      const digits = waCfg.replace(/\D+/g, '');
      if(digits.length >= 8){
        const normalized = digits.length === 9 ? '221' + digits : digits;
        return `https://wa.me/${normalized}?text=${text}`;
      }
    }
    const contactDigits = String(st.footerContact || '').replace(/\D+/g, '');
    const match = contactDigits.match(/221\d{9}|\d{9}/);
    const phone = match ? (match[0].length === 9 ? '221' + match[0] : match[0]) : '221770000000';
    return `https://wa.me/${phone}?text=${text}`;
  },
  sbMapPubBanner(b){
    if(!b || typeof b !== 'object') return null;
    const rawPos = String(b.position || '').toLowerCase().trim();
    const position = ['left','center','right'].includes(rawPos) ? rawPos : '';
    if(!position) return null;
    return {
      id: String(b.id || ''),
      title: String(b.title || b.name || '').trim(),
      imageUrl: this.sanitizeBannerImageUrl(b.image_url || b.img || ''),
      linkUrl: this.sanitizeBannerUrl(b.link_url || b.link || ''),
      position,
      isActive: b.is_active !== false,
      expiresAt: b.expires_at || null,
      clicksCount: Number(b.clicks_count || 0),
      createdAt: b.created_at || null
    };
  },
  isPubBannerExpired(b){
    if(!b || !b.expiresAt) return false;
    const ts = new Date(b.expiresAt).getTime();
    return Number.isFinite(ts) && ts <= Date.now();
  },
  isPubBannerActive(b){
    return Boolean(b && b.isActive && !this.isPubBannerExpired(b) && ['left','center','right'].includes(b.position));
  },
  fallbackBanners(){
    return [];
  },
  bannerPool(){
    return (this.state.pubBanners || []).filter(b=>this.isPubBannerActive(b));
  },
  async loadPubBanners(skipRender = false){
    if(!this.isDirectSupabaseReady()){
      this.state.pubBanners = [];
      this.state.pubBannerLoaded = true;
      if(!skipRender) this.renderPartnerBanners();
      return [];
    }
    try{
      const res = await this.sbRestFetch('/banners?select=*&position=in.(left,center,right)&is_active=eq.true&order=created_at.desc', { method:'GET' }, false);
      if(res.ok && Array.isArray(res.data)){
        this.state.pubBanners = res.data.map(b=>this.sbMapPubBanner(b)).filter(Boolean);
        this.state.pubBannerLoaded = true;
      } else if(!this.state.pubBannerLoaded){
        this.state.pubBanners = [];
        this.state.pubBannerLoaded = true;
      }
    }catch(e){
      if(!this.state.pubBannerLoaded){
        this.state.pubBanners = [];
        this.state.pubBannerLoaded = true;
      }
    }
    if(!skipRender){
      const view = (location.hash.replace('#','') || 'home').split(':')[0].replace(/^\//,'');
      if(view==='home') this.renderPartnerBanners();
    }
    return this.state.pubBanners;
  },
  async loadBanners(){
    return this.loadPubBanners(false);
  },
  onPubBannerClick(bannerId, rawUrl){
    const url = this.sanitizeBannerUrl(rawUrl);
    if(bannerId){
      const list = this.state.pubBanners || [];
      const found = list.find(b=>String(b.id)===String(bannerId));
      if(found) found.clicksCount = Number(found.clicksCount || 0) + 1;
      const admList = this.state.pubBannerAdminList || [];
      const foundAdm = admList.find(b=>String(b.id)===String(bannerId));
      if(foundAdm) foundAdm.clicksCount = Number(foundAdm.clicksCount || 0) + 1;
      if(this.isDirectSupabaseReady()){
        this.sbRpc('increment_banner_click', { p_banner_id: String(bannerId) }).catch(()=>{});
      }
    }
    if(url){
      window.open(url, '_blank', 'noopener');
    }
  },
  openPubPlaceholderWhatsApp(slotLabel){
    const url = this.getAirbubessWhatsAppUrl(`Bonjour Airbubess, je souhaite annoncer sur l'emplacement publicitaire « ${slotLabel} » de la page d'accueil.`);
    window.open(url, '_blank', 'noopener');
  },
  pubPlaceholderHTML(slot){
    const slotLabel = slot === 'left' ? 'Gauche' : (slot === 'right' ? 'Droite' : 'Centre');
    const safeLabel = this.escapeHtml(slotLabel);
    return `
      <span class="pb-ph-badge">📢 Espace pub · ${safeLabel}</span>
      <div class="pb-ph-title">Votre publicité ici</div>
      <p class="pb-ph-sub">Touchez des milliers d'acheteurs sur Airbubess</p>
      <span class="pb-ph-cta">💬 Réserver sur WhatsApp</span>
    `;
  },
  pubBannerMediaHTML(b, withTag){
    const title = this.escapeHtml(b.title || 'Partenaire Airbubess');
    const img = b.imageUrl
      ? `<img class="pb-pub-img" src="${this.escapeHtml(b.imageUrl)}" alt="${title}" loading="lazy" decoding="async">`
      : '';
    return `
      ${withTag ? '<span class="pb-tag">Sponsorisé</span>' : ''}
      ${img}
      <div class="pb-pub-scrim"></div>
      <div class="pb-pub-caption">
        <span class="pb-pub-name">${title}</span>
        ${b.linkUrl ? '<span class="pb-pub-cta-mini">Voir →</span>' : ''}
      </div>
    `;
  },
  startPartnerBanner(){
    this.renderPartnerBanners();
    this.loadPubBanners(false);
    this.loadCreditPartners();
    setInterval(()=>{
      const pool = this.bannerPool().filter(b=>b.position==='center');
      if(pool.length <= 1) return;
      this.state.partnerIndex = (this.state.partnerIndex + 1) % pool.length;
      this.renderPartnerCarousel();
    }, 4500);
  },
  renderPartnerBanners(){
    const leftEl = document.getElementById('partnerLeft');
    const rightEl = document.getElementById('partnerRight');
    const zone = document.getElementById('bannerZone');
    const active = this.bannerPool();
    const leftBanner = active.find(b=>b.position==='left') || null;
    const rightBanner = active.find(b=>b.position==='right') || null;

    if(zone){
      zone.classList.remove('no-carousel', 'only-carousel');
      zone.style.display = '';
    }

    const renderSquare = (el, banner, slot)=>{
      if(!el) return;
      el.style.display = '';
      el.style.background = '';
      el.classList.remove('pb-full-media', 'pb-pub-slot', 'pb-placeholder');
      if(banner){
        el.classList.add('pb-pub-slot');
        el.setAttribute('aria-label', banner.title || 'Publicité partenaire');
        el.innerHTML = this.pubBannerMediaHTML(banner, true);
        el.style.cursor = banner.linkUrl ? 'pointer' : 'default';
        el.onclick = ()=> this.onPubBannerClick(banner.id, banner.linkUrl);
      } else {
        const label = slot === 'left' ? 'Gauche' : 'Droite';
        el.classList.add('pb-placeholder');
        el.setAttribute('aria-label', 'Votre publicité ici — Réserver sur WhatsApp');
        el.innerHTML = this.pubPlaceholderHTML(slot);
        el.style.cursor = 'pointer';
        el.onclick = ()=> this.openPubPlaceholderWhatsApp(label);
      }
    };

    renderSquare(leftEl, leftBanner, 'left');
    renderSquare(rightEl, rightBanner, 'right');
    this.renderPartnerCarousel();
  },
  renderPartnerCarousel(){
    const el = document.getElementById('partnerCarousel');
    if(!el) return;
    const list = this.bannerPool().filter(b=>b.position==='center');
    el.style.display = '';
    el.style.background = '';
    el.classList.remove('pb-full-media', 'pb-pub-slot', 'pb-placeholder');

    if(!list.length){
      el.classList.add('pb-placeholder');
      el.setAttribute('aria-label', 'Votre publicité ici — Réserver sur WhatsApp');
      el.innerHTML = this.pubPlaceholderHTML('center');
      el.style.cursor = 'pointer';
      el.onclick = ()=> this.openPubPlaceholderWhatsApp('Centre');
      return;
    }

    if(this.state.partnerIndex >= list.length) this.state.partnerIndex = 0;
    const b = list[this.state.partnerIndex % list.length];
    el.classList.add('pb-pub-slot');
    el.setAttribute('aria-label', b.title || 'Publicité partenaire');
    el.style.cursor = b.linkUrl ? 'pointer' : 'default';
    el.onclick = ()=> this.onPubBannerClick(b.id, b.linkUrl);
    const dots = list.length > 1
      ? `<div class="pb-dots">${list.map((_,d)=>`<span class="${d===this.state.partnerIndex?'active':''}" title="${this.escapeHtml(list[d].title||'Bannière')}" onclick="event.stopPropagation();App.goPartnerSlide(${d})"></span>`).join('')}</div>`
      : '';
    el.innerHTML = this.pubBannerMediaHTML(b, true) + dots;
  },
  goPartnerSlide(i){ this.state.partnerIndex = i; this.renderPartnerCarousel(); },

  doHeaderSearch(){
    const q = document.getElementById('searchInput').value.trim();
    const region = document.getElementById('searchRegion').value;
    const villeEl = document.getElementById('searchVille');
    const ville = (region && villeEl && !villeEl.classList.contains('hidden')) ? villeEl.value : '';
    this.state.filters = { category:null, subcategory:null, region: region||null, ville: ville||null, quartier:null, minPrice:'', maxPrice:'', sort:'recent', query:q, gratuitOnly:false };
    this.go('listings');
  },

  /* ---------- CARTE ANNONCE ---------- */
  getAdMetaFields(ad){
    const attrs = (ad && ad.attrs && typeof ad.attrs === 'object') ? ad.attrs : {};
    const rawEtat = String((ad && ad.etat) || attrs.etat || attrs.etatBien || '').trim();
    const hideProdMeta = this.shouldHideEtatAndEchange(ad && ad.category);
    const etat = (hideProdMeta || rawEtat.toLowerCase() === 'non applicable') ? '' : rawEtat;
    const rawLiv = typeof ad?.livraison_disponible === 'boolean'
      ? ad.livraison_disponible
      : (typeof attrs.livraison_disponible === 'boolean'
        ? attrs.livraison_disponible
        : String(attrs.livraisonDisponible || '').toLowerCase() === 'oui');
    const livraison = hideProdMeta ? false : rawLiv;
    const deplacement = this.shouldShowDeplacementVisite(ad && ad.category) && Boolean(
      (ad && ad.deplacement_visite) ||
      attrs.deplacement_visite === true ||
      String(attrs.deplacementVisite || '').toLowerCase() === 'oui'
    );
    const rawWa = String((ad && ad.whatsapp) || attrs.whatsapp || '').trim();
    const whatsapp = this.cleanAdWhatsapp(rawWa);
    const couleur = String((ad && ad.couleur) || attrs.couleur || '').trim();
    const matiere = String((ad && ad.matiere) || attrs.matiere || '').trim();
    const marque = String((ad && ad.marque) || attrs.marque || '').trim();
    const genre = String((ad && ad.genre) || attrs.genre || '').trim();
    return { etat, livraison, deplacement, whatsapp, couleur, matiere, marque, genre };
  },
  cleanAdWhatsapp(rawPhone){
    const s = String(rawPhone || '').trim();
    if(!s) return '';
    let digits = s.replace(/\D+/g, '');
    if(digits.startsWith('00')) digits = digits.slice(2);
    const localDigits = digits.startsWith('221') && digits.length > 9 ? digits.slice(3) : digits;
    if(!localDigits || localDigits === '787777878' || digits === '787777878' || digits === '221787777878') return '';
    return s;
  },
  formatTelHref(rawPhone){
    const cleaned = this.cleanAdWhatsapp(rawPhone);
    if(!cleaned) return '';
    const trimmed = cleaned.trim();
    const digits = trimmed.replace(/\D+/g, '');
    if(digits.length < 8 || digits.length > 15) return '';
    if(trimmed.startsWith('+')) return `tel:+${digits}`;
    if(trimmed.startsWith('00')) return `tel:+${digits.slice(2)}`;
    if(digits.startsWith('221') && digits.length >= 11) return `tel:+${digits}`;
    return `tel:+221${digits}`;
  },
  formatWhatsAppHref(rawPhone, adTitle){
    const cleaned = this.cleanAdWhatsapp(rawPhone);
    if(!cleaned) return '';
    let digits = cleaned.replace(/\D+/g, '');
    if(digits.startsWith('00')) digits = digits.slice(2);
    if(digits.length === 9) digits = '221' + digits;
    if(digits.length < 8 || digits.length > 15) return '';
    const msg = `Bonjour, je suis intéressé par votre annonce « ${String(adTitle || 'votre annonce').trim()} » sur Airbubess.`;
    return `https://wa.me/${digits}?text=${encodeURIComponent(msg)}`;
  },
  adCardHTML(ad, opts = {}){
    const fav = this.state.favorites.has(ad.id);
    const meta = this.getAdMetaFields(ad);
    const isPriority = Boolean(opts && opts.priority);
    const badgesHtml = (ad.badges || []).map(b=>`<span class="badge ${b}">${b}</span>`).join('')
      + (ad.gratuit ? '<span class="badge gratuit">Gratuit</span>' : '')
      + (meta.livraison ? '<span class="badge livraison">🚚 Livraison</span>' : '');
    const villeTxt = String(ad.ville || '').trim();
    const quartierTxt = String(ad.quartier || '').trim();
    const locParts = [villeTxt, quartierTxt].filter(Boolean);
    const locStr = locParts.length ? this.escapeHtml(locParts.join(' · ')) : 'Sénégal';
    const metaChips = meta.etat
      ? `<div class="ad-card-chips"><span class="ad-chip-etat">${this.escapeHtml(meta.etat)}</span></div>`
      : '';
    const statusTag = this.isAdExpired(ad)
      ? `<span class="status-tag">Archivée</span>`
      : (ad.status!=='Validee' ? `<span class="status-tag">${this.statusLabel(ad.status)}</span>` : '');
    const firstPhoto = (Array.isArray(ad.photos) && ad.photos[0]) ? ad.photos[0] : ph('Airbubess','200');
    const imgLoadAttrs = isPriority ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"';
    return `<div class="ad-card" onclick="App.go('ad','${ad.id}')">
      <div class="thumb-wrap">
        <img src="${firstPhoto}" alt="${this.escapeHtml(ad.title)}" ${imgLoadAttrs}>
        <div class="badges">${badgesHtml}</div>
        <button class="fav-btn ${fav?'active':''}" onclick="event.stopPropagation(); App.toggleFavorite('${ad.id}')">${fav?'♥':'♡'}</button>
        <button class="share-btn-card" title="Partager cette annonce" aria-label="Partager cette annonce" onclick="event.stopPropagation(); App.shareAd('${ad.id}')">${this.ICONS.share}</button>
        ${statusTag}
      </div>
      <div class="body">
        <p class="price">${this.formatAdPrice(ad)}</p>
        <p class="title">${this.escapeHtml(ad.title)}</p>
        ${metaChips}
        <p class="loc">📍 ${locStr} · ${this.timeAgo(ad.createdAt)}</p>
      </div>
    </div>`;
  },
  inlineBannerHTML(){
    return `<div class="inline-banner">
      <div><h4>Boostez votre annonce 🚀</h4><p>Passez en Premium ou Urgent pour être vu par plus d'acheteurs.</p></div>
      <button class="btn-secondary" style="background:#fff;" onclick="App.go('post')">En savoir plus</button>
    </div>`;
  },
  adWarningHTML(compact){
    return `<div class="ad-warning${compact?' compact':''}">
      <span class="ad-warn-ico">⚠️</span>
      <span>Le site est uniquement une plateforme de mise en relation. Les transactions sont effectuées sous la responsabilité des acheteurs et des vendeurs.</span>
    </div>`;
  },
  financeWarningHTML(compact){
    return `<div class="ad-warning${compact?' compact':''}" role="note">
      <span class="ad-warn-ico">🛡️</span>
      <span>Rappel : Ne versez jamais de frais de dossier à l'avance à un particulier pour obtenir un crédit.</span>
    </div>`;
  },

  async refreshPublicAds(force){
    if(!this.isDirectSupabaseReady() || this._publicAdsRefreshing) return;
    const now = Date.now();
    if(!force && this._publicAdsFetchedAt && (now - this._publicAdsFetchedAt) < 10000) return;
    this._publicAdsRefreshing = true;
    try{
      const res = await this.fetchPublicAdsLite(this.PUBLIC_ADS_LIMIT, Boolean(this.state.userToken));
      if(res.ok && Array.isArray(res.data)){
        const prevSig = this.state.ads.map(a=>`${a.id}:${a.status}:${a.createdAt}:${(a.badges||[]).join(',')}`).join('|');
        this.state.ads = res.data.map(a=>this.sbMapAd(a));
        this.state.adsLoading = false;
        this.state.adsLoaded = true;
        this.state.adsFromCache = false;
        this._publicAdsFetchedAt = Date.now();
        this.saveAdsToCache(this.state.ads);
        this.checkSearchAlerts(true);
        const nextSig = this.state.ads.map(a=>`${a.id}:${a.status}:${a.createdAt}:${(a.badges||[]).join(',')}`).join('|');
        if(prevSig !== nextSig){
          const currentView = (location.hash.replace('#','').replace(/^\//,'').split(':')[0] || 'home');
          if(currentView === 'home') this.renderHome(true);
          else if(currentView === 'listings') this.renderListings();
        }
      } else {
        this.state.adsLoading = false;
      }
    }catch(e){
      this.state.adsLoading = false;
    }
    finally { this._publicAdsRefreshing = false; }
  },
  /* ---------- ACCUEIL ---------- */
  renderHome(skipRefresh){
    if(!skipRefresh && this.isDirectSupabaseReady()){
      this.refreshPublicAds(false);
      this.refreshAppConfig(false);
    }
    const seenIds = new Set();
    const validAds = this.state.ads.filter(a=>{
      if(!this.isPublicAd(a)) return false;
      const key = String(a.id);
      if(seenIds.has(key)) return false;
      seenIds.add(key);
      return true;
    });
    const showSkeleton = Boolean(this.state.adsLoading && !validAds.length);
    const premium = showSkeleton ? [] : validAds.filter(a=>Array.isArray(a.badges) && a.badges.includes('premium')).slice(0,4);
    const premiumIds = new Set(premium.map(a=>String(a.id)));
    const recent = showSkeleton ? [] : [...validAds].filter(a=>!premiumIds.has(String(a.id))).sort((a,b)=>b.createdAt-a.createdAt).slice(0,12);

    this.renderPartnerBanners();

    let priorityUsed = 0;
    const premiumGrid = premium.map(a=>this.adCardHTML(a, { priority: (priorityUsed++) < 4 })).join('');
    let recentGrid = '';
    if(showSkeleton){
      recentGrid = this.adSkeletonGridHTML(8);
    } else if(!recent.length && !premium.length){
      recentGrid = `<div class="empty-state" style="grid-column:1/-1;"><div class="emoji">📭</div><p>Aucune annonce publiée pour le moment.</p><button class="btn-primary" onclick="App.go('post')">+ Déposer la première annonce</button></div>`;
    } else {
      recent.forEach((ad,i)=>{
        recentGrid += this.adCardHTML(ad, { priority: (priorityUsed++) < 4 });
        if(i===7) recentGrid += this.inlineBannerHTML();
      });
    }

    document.getElementById('app').innerHTML = `
      ${premium.length ? `
      <div class="section-title"><h2>⭐ Annonces Premium</h2><a onclick="App.go('listings')">Voir tout</a></div>
      <div class="listing-grid">${premiumGrid}</div>` : ''}

      <div class="section-title"><h2>Annonces récentes</h2><a onclick="App.go('listings')">Voir tout</a></div>
      <div class="listing-grid">${recentGrid}</div>

      ${this.videoBannerHTML()}
    `;
    this.refreshFavCount();
  },

  /* ---------- LISTE / RECHERCHE / FILTRES ---------- */
  getFilteredAds(){
    const f = this.state.filters;
    let list = this.state.ads.filter(a=>this.isPublicAd(a));
    if(f.category) list = list.filter(a=>a.category===f.category);
    if(f.subcategory) list = list.filter(a=>a.subcategory===f.subcategory);
    if(f.region) list = list.filter(a=>a.region===f.region);
    if(f.ville) list = list.filter(a=>a.ville===f.ville);
    if(f.quartier) list = list.filter(a=>a.quartier===f.quartier);
    if(f.minPrice) list = list.filter(a=>a.price>=Number(f.minPrice));
    if(f.maxPrice) list = list.filter(a=>a.price<=Number(f.maxPrice));
    if(f.gratuitOnly) list = list.filter(a=>a.gratuit);
    if(f.query){
      const q = f.query.toLowerCase();
      list = list.filter(a=> a.title.toLowerCase().includes(q) || a.description.toLowerCase().includes(q));
    }
    if(f.sort==='price_asc') list.sort((a,b)=>a.price-b.price);
    else if(f.sort==='price_desc') list.sort((a,b)=>b.price-a.price);
    else list.sort((a,b)=>b.createdAt-a.createdAt);
    return list;
  },

  renderListings(){
    const f = this.state.filters;
    const cat = f.category ? this.catById(f.category) : null;
    const subs = cat ? cat.subs : [];
    const villes = (f.region && REGIONS[f.region]) ? Object.keys(REGIONS[f.region].villes) : [];
    const quartiers = (f.region && f.ville && REGIONS[f.region] && REGIONS[f.region].villes[f.ville]) ? REGIONS[f.region].villes[f.ville] : [];

    document.getElementById('app').innerHTML = `
      <div class="listings-layout">
        <aside class="filters-panel">
          <h4>Filtrer les résultats</h4>
          <div class="filter-group">
            <label>Catégorie</label>
            <select id="fCategory" onchange="App.updateFilter('category', this.value); App.updateFilter('subcategory', null); App.go('listings')">
              <option value="">Toutes catégories</option>
              ${CATEGORIES.map(c=>`<option value="${c.id}" ${f.category===c.id?'selected':''}>${c.icon} ${c.name}</option>`).join('')}
            </select>
          </div>
          ${subs.length ? `<div class="filter-group">
            <label>Sous-catégorie</label>
            <select id="fSub" onchange="App.updateFilter('subcategory', this.value); App.go('listings')">
              <option value="">Toutes</option>
              ${subs.map(s=>`<option value="${s.id}" ${f.subcategory===s.id?'selected':''}>${s.name}</option>`).join('')}
            </select>
          </div>` : ''}
          <div class="filter-group">
            <label>Région</label>
            <select id="fRegion" onchange="App.updateFilter('region', this.value); App.updateFilter('ville', null); App.updateFilter('quartier', null); App.go('listings')">
              <option value="">Toutes les régions</option>
              ${Object.keys(REGIONS).map(r=>`<option value="${r}" ${f.region===r?'selected':''}>${r}</option>`).join('')}
            </select>
          </div>
          ${villes.length ? `<div class="filter-group">
            <label>Ville / Département</label>
            <select onchange="App.updateFilter('ville', this.value); App.updateFilter('quartier', null); App.go('listings')">
              <option value="">Toutes les villes</option>
              ${villes.map(v=>`<option value="${v}" ${f.ville===v?'selected':''}>${v}</option>`).join('')}
            </select>
          </div>` : ''}
          ${quartiers.length ? `<div class="filter-group">
            <label>Quartier</label>
            <select onchange="App.updateFilter('quartier', this.value); App.go('listings')">
              <option value="">Tous les quartiers</option>
              ${quartiers.map(q=>`<option value="${q}" ${f.quartier===q?'selected':''}>${q}</option>`).join('')}
            </select>
          </div>` : ''}
          <div class="filter-group">
            <label>Prix (FCFA)</label>
            <div class="price-range">
              <input type="number" placeholder="Min" id="fMin" value="${f.minPrice}">
              <input type="number" placeholder="Max" id="fMax" value="${f.maxPrice}">
            </div>
          </div>
          <div class="filter-group">
            <label class="checkbox-row" style="text-transform:none;font-weight:600;">
              <input type="checkbox" id="fGratuit" ${f.gratuitOnly?'checked':''}> Annonces gratuites uniquement
            </label>
          </div>
          <div class="filter-group">
            <label>Trier par</label>
            <select id="fSort" onchange="App.updateFilter('sort', this.value); App.go('listings')">
              <option value="recent" ${f.sort==='recent'?'selected':''}>Plus récentes</option>
              <option value="price_asc" ${f.sort==='price_asc'?'selected':''}>Prix croissant</option>
              <option value="price_desc" ${f.sort==='price_desc'?'selected':''}>Prix décroissant</option>
            </select>
          </div>
          <button class="btn-primary" style="width:100%;margin-bottom:8px;" onclick="App.applyPriceFilters()">Appliquer</button>
          <button class="btn-secondary" style="width:100%;" onclick="App.resetFilters()">Réinitialiser</button>
        </aside>
        <section>
          <div class="listings-toolbar">
            <input id="listingsSearchInput" type="text" placeholder="Rechercher dans les résultats..." value="${this.escapeHtml(f.query)}" style="padding:9px 12px;border:1px solid var(--border);border-radius:8px;font-size:13px;min-width:220px;"
              onkeydown="if(event.key==='Enter'){App.updateFilter('query', this.value); App.go('listings');}">
            <button type="button" class="search-alert-btn" onclick="App.createSearchAlert()">🔔 Créer une alerte pour cette recherche</button>
            <span class="results-count" id="resultsCount"></span>
          </div>
          <div class="listing-grid" id="listingsGrid"></div>
        </section>
      </div>
    `;
    document.getElementById('fGratuit').addEventListener('change', e=>{ this.updateFilter('gratuitOnly', e.target.checked); this.go('listings'); });
    const results = this.getFilteredAds();
    document.getElementById('resultsCount').textContent = `${results.length} annonce${results.length>1?'s':''} trouvée${results.length>1?'s':''}`;
    let grid = '';
    if(results.length===0){
      grid = `<div class="empty-state" style="grid-column:1/-1;"><div class="emoji">🔍</div><p>Aucune annonce ne correspond à votre recherche.</p></div>`;
    } else {
      results.forEach((ad,i)=>{ grid += this.adCardHTML(ad, { priority: i < 4 }); if(i===5) grid += this.inlineBannerHTML(); });
    }
    document.getElementById('listingsGrid').innerHTML = grid;
    this.refreshFavCount();
  },
  updateFilter(key, val){ this.state.filters[key] = val || null; },
  applyPriceFilters(){
    this.state.filters.minPrice = document.getElementById('fMin').value;
    this.state.filters.maxPrice = document.getElementById('fMax').value;
    this.go('listings');
  },
  resetFilters(){
    this.state.filters = { category:null, subcategory:null, region:null, ville:null, quartier:null, minPrice:'', maxPrice:'', sort:'recent', query:'', gratuitOnly:false };
    this.go('listings');
  },

  /* ---------- FICHE ANNONCE ---------- */
  renderAdDetail(id){
    const ad = this.state.ads.find(a=>a.id===id);
    if(!ad){ document.getElementById('app').innerHTML = `<div class="empty-state"><p>Annonce introuvable.</p></div>`; return; }
    const isOwner = Boolean(this.state.currentUser && this.state.currentUser.id === ad.sellerId);
    const isAdm = Boolean(this.state.adminAuthed);
    const expired = this.isAdExpired(ad);
    if(expired && !isOwner && !isAdm){
      document.getElementById('app').innerHTML = `<div class="empty-state"><div class="emoji">📦</div><p>Cette annonce a été archivée (plus de 60 jours) et n'est plus disponible en public.</p><button class="btn-primary" onclick="App.go('listings')">Voir les annonces actives</button></div>`;
      return;
    }
    if(ad._partial && this.isDirectSupabaseReady() && this._hydratingAdId !== ad.id){
      this._hydratingAdId = ad.id;
      this.fetchFullAdById(ad.id).then(full=>{
        this._hydratingAdId = null;
        if(full){
          const current = location.hash.replace('#','').replace(/^\//,'');
          if(current === 'ad:' + ad.id) this.renderAdDetail(ad.id);
        }
      }).catch(()=>{ this._hydratingAdId = null; });
    }
    ad.views = (ad.views||0) + 1;
    if(this.isDirectSupabaseReady()){
      this.sbRpc('increment_ad_views', { p_ad_id: ad.id }).catch(()=>{});
    } else if(this.state.supabaseEnabled){
      fetch('/api/ads/' + encodeURIComponent(ad.id) + '/view', { method:'POST' }).catch(()=>{});
    }
    const seller = this.userById(ad.sellerId);
    const sub = this.subById(ad.category, ad.subcategory);
    const cat = this.catById(ad.category);
    const fav = this.state.favorites.has(ad.id);
    this.updateAdSEO(ad);

    const rawDetails = (ad.details && typeof ad.details === 'object' && !Array.isArray(ad.details)) ? ad.details : {};
    const rawAttrs = (ad.attrs && typeof ad.attrs === 'object' && !Array.isArray(ad.attrs)) ? ad.attrs : {};
    const attrsObj = { ...rawDetails, ...rawAttrs };
    const adMeta = this.getAdMetaFields(ad);
    const fmtAttrVal = (val)=>{
      if(Array.isArray(val)) return val.map(x=>String(x||'').trim()).filter(Boolean).join(', ');
      if(typeof val === 'boolean') return val ? 'Oui' : 'Non';
      return String(val ?? '').trim();
    };
    const isModeAcc = this.isModeOrAccessoiresCategory(ad.category, ad.subcategory);
    const hideProdMeta = this.shouldHideEtatAndEchange(ad.category);
    const seenKeys = new Set(['prixNegociable','surDevis','prixSurDevis','echangePossible','etat','etatBien','livraison_disponible','livraisonDisponible','deplacement_visite','deplacementVisite','typeAnnonceur','whatsapp','ville','quartier','region']);
    const tableEntries = [];
    const pushRow = (key, label, value)=>{
      const formatted = fmtAttrVal(value);
      if(formatted === '') return;
      if(key) seenKeys.add(key);
      tableEntries.push([label, formatted]);
    };
    pushRow('etat', 'État', adMeta.etat);
    pushRow('typeAnnonceur', "Type d'annonceur", attrsObj.typeAnnonceur || (seller && seller.type === 'pro' ? 'Professionnel / Boutique' : ''));
    if(!hideProdMeta) pushRow('livraison_disponible', 'Livraison disponible', adMeta.livraison ? 'Oui' : 'Non');
    if(adMeta.deplacement) pushRow('deplacement_visite', 'Déplacement / Visite possible', 'Oui');
    pushRow('ville', 'Ville', ad.ville);
    pushRow('quartier', 'Quartier', ad.quartier);
    if(isModeAcc){
      pushRow('couleur', 'Couleur', adMeta.couleur);
      pushRow('matiere', 'Matière', adMeta.matiere);
      pushRow('marque', 'Marque', adMeta.marque);
      pushRow('genre', 'Genre', adMeta.genre);
    }
    if(sub && Array.isArray(sub.fields)){
      sub.fields.forEach(f=>{
        if(seenKeys.has(f.name)) return;
        pushRow(f.name, f.label, attrsObj[f.name]);
      });
    }
    const EXTRA_LABELS = {
      marque:'Marque', modele:'Modèle / Référence', annee:'Année', anneeFabrication:'Année de fabrication',
      alimentation:'Alimentation / Énergie', optionsGaranties:'Options / Garanties',
      organisme:"Nom de l'organisme / Cabinet", typeService:'Type de service',
      publicConcerne:'Public concerné', optionsFinance:'Options',
      etablissement:"Nom de l'établissement", cuisineStanding:'Type de cuisine / Standing',
      optionsServices:'Options & Services', espece:'Espèce', quantite:'Quantité',
      race:'Race', agePoids:'Âge / Poids estimé', optionsAnimaux:'Options', kilometrage:'Kilométrage (km)',
      carburant:'Carburant', boite:'Boîte de vitesse', stockage:'Stockage',
      couleur:'Couleur', matiere:'Matière', genre:'Genre', taille:'Taille', pointure:'Pointure',
      ram:'RAM', superficie:'Surface (m²)', pieces:'Nombre de pièces', chambres:'Chambres',
      sallesBain:'Salles de bain', meuble:'Meublé', origine:'Origine / Dédouanement', climatisation:'Climatisation'
    };
    Object.entries(attrsObj).forEach(([k, v])=>{
      if(seenKeys.has(k) || !EXTRA_LABELS[k]) return;
      pushRow(k, EXTRA_LABELS[k], v);
    });
    const attrsRows = tableEntries.map(([lbl, v]) => `<tr><td>${this.escapeHtml(lbl)}</td><td><b>${this.escapeHtml(v)}</b></td></tr>`).join('');
    const modeBadgesList = [
      adMeta.couleur ? { icon:'🎨', label:'Couleur', value:adMeta.couleur } : null,
      adMeta.matiere ? { icon:'🧵', label:'Matière', value:adMeta.matiere } : null,
      adMeta.marque ? { icon:'🏷️', label:'Marque', value:adMeta.marque } : null,
      adMeta.genre ? { icon:'👤', label:'Genre', value:adMeta.genre } : null
    ].filter(Boolean);
    const modeBadgesHtml = modeBadgesList.length
      ? `<div class="detail-mode-badges" aria-label="Caractéristiques">${modeBadgesList.map(b=>`<span class="mode-attr-badge"><span>${b.icon}</span><small>${this.escapeHtml(b.label)} :</small><b>${this.escapeHtml(b.value)}</b></span>`).join('')}</div>`
      : '';
    const priceTagsHtml = [
      (attrsObj.surDevis || attrsObj.prixSurDevis) ? '<span class="detail-price-tag">📝 Sur devis / À convenir</span>' : '',
      attrsObj.prixNegociable ? '<span class="detail-price-tag">💬 Prix négociable</span>' : '',
      (!hideProdMeta && attrsObj.echangePossible) ? '<span class="detail-price-tag">🔄 Échange possible</span>' : '',
      adMeta.livraison ? '<span class="detail-price-tag is-delivery">🚚 Livraison disponible</span>' : '',
      adMeta.deplacement ? '<span class="detail-price-tag is-delivery">🚗 Déplacement / Visite possible</span>' : ''
    ].filter(Boolean).join('');

    const waPhone = adMeta.whatsapp;
    const telHref = waPhone ? this.formatTelHref(waPhone) : '';
    const waHref = waPhone ? this.formatWhatsAppHref(waPhone, ad.title) : '';

    const badgesHtml = (ad.badges || []).map(b=>`<span class="badge ${b}">${b}</span>`).join('')
      + (adMeta.livraison ? '<span class="badge livraison">🚚 Livraison</span>' : '');
    const locDisplay = [ad.quartier, ad.ville, ad.region].filter(Boolean).join(', ');

    const similar = this.state.ads.filter(a=>this.isPublicAd(a) && a.category===ad.category && a.id!==ad.id).slice(0,4);
    const archiveBannerHtml = expired ? `
      <div class="archive-banner">
        <span>📦 <b>Annonce archivée (+60 jours)</b> — Elle est masquée du public jusqu'à son renouvellement.</span>
        <button class="btn-primary" onclick="App.renewAd('${ad.id}', ${isAdm && !isOwner ? 'true' : 'false'})">🔄 Renouveler (+60 jours)</button>
      </div>` : '';

    document.getElementById('app').innerHTML = `
      <div style="font-size:12.5px;color:var(--text-muted);margin:16px 0 4px;">
        <a onclick="App.go('home')" style="cursor:pointer;">Accueil</a> ›
        <a onclick="App.filterAndGo('${ad.category}')" style="cursor:pointer;">${cat?cat.name:''}</a> ›
        <span>${this.escapeHtml(ad.title)}</span>
      </div>
      ${archiveBannerHtml}
      <div class="detail-layout">
        <div>
          <div class="gallery-main" id="galleryMain" onclick="App.openLightbox('${ad.id}', 0)">
            <img id="galleryMainImg" src="${(Array.isArray(ad.photos) && ad.photos[0]) ? ad.photos[0] : ph('Airbubess','600')}" alt="${this.escapeHtml(ad.title)}">
          </div>
          <div class="gallery-thumbs">
            ${(Array.isArray(ad.photos) ? ad.photos : []).map((p,i)=>`<img src="${p}" class="${i===0?'active':''}" loading="lazy" decoding="async" onclick="App.setGalleryImg('${ad.id}',${i})">`).join('')}
          </div>
          <div class="detail-card" style="margin-top:16px;">
            <div class="badges" style="position:static;flex-direction:row;flex-wrap:wrap;margin-bottom:8px;">${badgesHtml}${ad.gratuit?'<span class="badge gratuit">Gratuit</span>':''}</div>
            <div class="detail-price-wrap">
              <p class="detail-price">${this.formatAdPrice(ad)}</p>
              ${priceTagsHtml}
            </div>
            <h1 class="detail-title">${this.escapeHtml(ad.title)}</h1>
            <div class="detail-meta">
              <span>📍 ${this.escapeHtml(locDisplay || 'Sénégal')}</span>
              ${adMeta.etat ? `<span>🏷️ ${this.escapeHtml(adMeta.etat)}</span>` : ''}
              <span>🕒 ${this.timeAgo(ad.createdAt)}</span>
              <span>👁️ ${ad.views} vues</span>
              <span>Réf. ${ad.id}</span>
            </div>
            ${modeBadgesHtml}
            ${this.isFinanceAd(ad.category, ad.subcategory) ? this.financeWarningHTML(true) : ''}
            <div class="share-row">
              <span class="share-label">Partager :</span>
              <button class="share-btn wa" onclick="App.shareVia('wa','${ad.id}')">${this.ICONS.wa} WhatsApp</button>
              <button class="share-btn fb" onclick="App.shareVia('fb','${ad.id}')">${this.ICONS.fb} Facebook</button>
              <button class="share-btn x" onclick="App.shareVia('x','${ad.id}')">${this.ICONS.x} X</button>
              <button class="share-btn copy" onclick="App.copyAdLink('${ad.id}')">${this.ICONS.link} Copier le lien</button>
            </div>
            ${attrsRows ? `<table class="attr-table"><tbody>${attrsRows}</tbody></table>` : ''}
            <div class="desc-block">${this.escapeHtml(ad.description)}</div>
            ${this.adWarningHTML()}
          </div>
        </div>
        <div>
          <div class="seller-card">
            <div class="seller-head">
              <div class="avatar">${seller?seller.name.split(' ').map(n=>n[0]).slice(0,2).join(''):'?'}</div>
              <div>
                <div class="seller-name">${seller?seller.name:'Utilisateur'} ${seller&&seller.type==='pro'?'<span class="badge pro" style="position:static;display:inline-block;">Pro</span>':''}</div>
                <div class="seller-type">${seller&&seller.type==='pro'?'Boutique professionnelle':'Vendeur particulier'} · membre Airbubess</div>
              </div>
            </div>
            ${this.adWarningHTML(true)}
            <div class="action-row">
              ${waHref ? `<a class="whatsapp-contact-btn" href="${this.escapeHtml(waHref)}" target="_blank" rel="noopener noreferrer">${this.ICONS.wa} Contacter sur WhatsApp</a>` : ''}
              <button class="report-link" style="margin:2px 0 4px;" onclick="App.openReportModal('${this.escapeHtml(ad.id)}')">🚩 Signaler cette annonce</button>
              ${telHref ? `<a class="phone-reveal" id="phoneBtn" style="display:flex;align-items:center;justify-content:center;gap:6px;text-decoration:none;" href="${this.escapeHtml(telHref)}">📞 Appeler ${this.escapeHtml(waPhone)}</a>` : ''}
              <button class="chat-btn" onclick="App.startChatWithAd('${this.escapeHtml(ad.id)}')">💬 Contacter par message</button>
              <button class="btn-secondary" onclick="App.toggleFavorite('${this.escapeHtml(ad.id)}', true)">${fav?'♥ Retirer des favoris':'♡ Ajouter aux favoris'}</button>
              <button class="btn-secondary" onclick="App.shareAd('${this.escapeHtml(ad.id)}')">↗ Partager cette annonce</button>
              ${seller ? `<button class="btn-secondary" onclick="App.go('vitrine','${this.escapeHtml(seller.id)}')">🏬 Voir la vitrine du vendeur</button>` : ''}
            </div>
          </div>
          ${seller && seller.type==='pro' ? `<div class="seller-card"><h4 style="margin:0 0 6px;font-size:13.5px;">À propos de la boutique</h4><p style="font-size:12.5px;color:var(--text-muted);margin:0;">${seller.shopDesc||''}</p></div>` : ''}
          ${this.creditEligible(ad) ? this.creditSimHTML(ad) : ''}
        </div>
      </div>
      ${similar.length ? `<div class="section-title"><h2>Annonces similaires</h2></div><div class="listing-grid">${similar.map(a=>this.adCardHTML(a)).join('')}</div>` : ''}
    `;
    this.refreshFavCount();
    if(this.creditEligible(ad)) this.creditSimUpdate();
  },
  setGalleryImg(adId, idx){
    const ad = this.state.ads.find(a=>a.id===adId);
    document.getElementById('galleryMainImg').src = ad.photos[idx];
    document.querySelectorAll('.gallery-thumbs img').forEach((img,i)=>img.classList.toggle('active', i===idx));
    document.getElementById('galleryMain').setAttribute('onclick', `App.openLightbox('${adId}', ${idx})`);
  },
  openLightbox(adId, idx){
    const ad = this.state.ads.find(a=>a.id===adId);
    this.openModal(`<button class="modal-close" onclick="App.closeModal()">✕</button>
      <div style="text-align:center;"><img class="lightbox-img" src="${ad.photos[idx]}"></div>`);
  },
  revealPhone(adId){
    const ad = this.state.ads.find(a=>a.id===adId);
    const waPhone = ad ? this.getAdMetaFields(ad).whatsapp : '';
    const telHref = this.formatTelHref(waPhone);
    const btn = document.getElementById('phoneBtn');
    if(!btn) return;
    if(!telHref){
      btn.remove();
      return;
    }
    btn.outerHTML = `<a class="phone-reveal" style="display:flex;align-items:center;justify-content:center;gap:6px;text-decoration:none;" href="${this.escapeHtml(telHref)}">📞 Appeler ${this.escapeHtml(waPhone)}</a>`;
    this.toast(`Numéro affiché : ${waPhone}`);
  },

  /* ---------- FAVORIS ---------- */
  async toggleFavorite(adId, rerenderDetail){
    const removing = this.state.favorites.has(adId);
    if(removing){ this.state.favorites.delete(adId); this.toast('Annonce retirée des favoris'); }
    else { this.state.favorites.add(adId); this.toast('Annonce ajoutée aux favoris ♥'); }
    this.refreshFavCount();
    const hash = location.hash.replace('#','');
    if(hash.startsWith('favoris')) this.renderFavoris();
    else if(rerenderDetail) this.renderAdDetail(adId);
    else if(hash.startsWith('home')) this.renderHome();
    else if(hash.startsWith('listings')) this.renderListings();
    if(this.isDirectSupabaseReady() && this.state.userToken && this.state.currentUser?.id){
      try{
        const uid = this.state.currentUser.id;
        if(removing){
          await this.sbRestFetch('/favorites?user_id=eq.' + encodeURIComponent(uid) + '&ad_id=eq.' + encodeURIComponent(adId), { method:'DELETE' });
        } else {
          await this.sbRestFetch('/favorites?on_conflict=user_id,ad_id', {
            method:'POST',
            headers:{ 'Prefer':'resolution=ignore-duplicates' },
            body: JSON.stringify({ user_id: uid, ad_id: adId })
          });
        }
      }catch(e){ /* silencieux */ }
    } else if(this.state.supabaseEnabled && this.state.userToken){
      try{
        if(removing){
          await fetch('/api/favorites/' + encodeURIComponent(adId), { method:'DELETE', headers: this.authHeaders(false) });
        } else {
          await fetch('/api/favorites', { method:'POST', headers: this.authHeaders(false), body: JSON.stringify({ adId }) });
        }
      }catch(e){ /* silencieux */ }
    }
  },
  refreshFavCount(){
    const n = this.state.favorites.size;
    const el = document.getElementById('favCount');
    el.textContent = n; el.classList.toggle('hidden', n===0);
  },
  renderFavoris(){
    const ads = [...this.state.favorites].map(id=>this.state.ads.find(a=>a.id===id)).filter(Boolean);
    document.getElementById('app').innerHTML = `
      <div class="section-title"><h2>Mes favoris</h2></div>
      ${ads.length ? `<div class="listing-grid">${ads.map(a=>this.adCardHTML(a)).join('')}</div>`
        : `<div class="empty-state"><div class="emoji">♡</div><p>Vous n'avez pas encore d'annonces favorites.</p></div>`}
    `;
    this.refreshFavCount();
  },

  /* ---------- PARTAGE D'ANNONCES ---------- */
  ICONS: {
    wa: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>',
    fb: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
    x: '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M18.9 2H22l-7.6 8.68L23 22h-6.9l-5.4-6.62L4.4 22H1.3l8.1-9.26L1 2h7.1l4.9 6.05L18.9 2Zm-1.2 18h1.7L7.4 3.9H5.6L17.7 20Z"/></svg>',
    link: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    share: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>'
  },
  adShareUrl(adId){ return location.origin + location.pathname + '#ad:' + adId; },
  adShareText(ad){ return `${ad.title} — ${this.formatAdPrice(ad)} | Airbubess`; },
  shareLinks(adId){
    const ad = this.state.ads.find(a=>a.id===adId);
    if(!ad) return null;
    const url = this.adShareUrl(adId);
    const text = this.adShareText(ad);
    return {
      url,
      wa: 'https://wa.me/?text=' + encodeURIComponent(text + ' ' + url),
      fb: 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url),
      x: 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(text) + '&url=' + encodeURIComponent(url)
    };
  },
  shareAd(adId){
    const ad = this.state.ads.find(a=>a.id===adId);
    if(!ad) return;
    if(navigator.share){
      navigator.share({ title:'Airbubess', text:this.adShareText(ad), url:this.adShareUrl(adId) })
        .then(()=>this.toast('Annonce partagée. Merci !'))
        .catch(err=>{ if(err && err.name!=='AbortError') this.openShareModal(adId); });
      return;
    }
    this.openShareModal(adId);
  },
  openShareModal(adId){
    const ad = this.state.ads.find(a=>a.id===adId);
    if(!ad) return;
    const links = this.shareLinks(adId);
    this.openModal(`
      <button class="modal-close" onclick="App.closeModal()">✕</button>
      <h3>Partager cette annonce</h3>
      <p class="sub">${this.escapeHtml(ad.title)}</p>
      <div class="share-grid">
        <a class="share-opt wa" href="${links.wa}" target="_blank" rel="noopener">${this.ICONS.wa} WhatsApp</a>
        <a class="share-opt fb" href="${links.fb}" target="_blank" rel="noopener">${this.ICONS.fb} Facebook</a>
        <a class="share-opt x" href="${links.x}" target="_blank" rel="noopener">${this.ICONS.x} X (Twitter)</a>
        <button class="share-opt copy" onclick="App.copyAdLink('${adId}')">${this.ICONS.link} Copier le lien</button>
      </div>
      <div class="share-link-box" onclick="App.copyAdLink('${adId}')" title="Cliquer pour copier">${links.url}</div>
    `);
  },
  shareVia(net, adId){
    const links = this.shareLinks(adId);
    if(links && links[net]) window.open(links[net], '_blank', 'noopener');
  },
  copyAdLink(adId){
    const links = this.shareLinks(adId);
    if(!links) return;
    const url = links.url;
    const ok = ()=>this.toast('Lien copié dans le presse-papiers ✅');
    const fallback = ()=>{
      try{
        const ta = document.createElement('textarea');
        ta.value = url; ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0;';
        document.body.appendChild(ta); ta.focus(); ta.select();
        const success = document.execCommand('copy');
        document.body.removeChild(ta);
        if(success) ok(); else this.toast('Copie impossible — sélectionnez le lien affiché.');
      }catch(e){ this.toast('Copie impossible — sélectionnez le lien affiché.'); }
    };
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(url).then(ok).catch(fallback);
    } else { fallback(); }
  },

  /* ---------- ESPACE ANNONCEUR / VITRINE PUBLIQUE ---------- */
  vitrineUrl(userId){ return location.origin + location.pathname + '#vitrine:' + userId; },
  vitrineText(user){ return `Découvrez la vitrine de ${user.name} sur Airbubess — toutes ses annonces en un clic !`; },
  vitrineLinks(userId){
    const user = this.userById(userId);
    if(!user) return null;
    const url = this.vitrineUrl(userId);
    const text = this.vitrineText(user);
    return {
      url,
      wa: 'https://wa.me/?text=' + encodeURIComponent(text + ' ' + url),
      fb: 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url),
      x: 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(text) + '&url=' + encodeURIComponent(url)
    };
  },
  trackVitrineShare(userId){
    const s = this.state.vitrineShares;
    s[userId] = (s[userId]||0) + 1;
  },
  shareVitrine(userId){
    const user = this.userById(userId);
    if(!user) return;
    this.trackVitrineShare(userId);
    if(navigator.share){
      navigator.share({ title:'Airbubess', text:this.vitrineText(user), url:this.vitrineUrl(userId) })
        .then(()=>this.toast('Vitrine partagée. Merci !'))
        .catch(err=>{ if(err && err.name!=='AbortError') this.openVitrineShareModal(userId); });
      return;
    }
    this.openVitrineShareModal(userId);
  },
  openVitrineShareModal(userId){
    const user = this.userById(userId);
    if(!user) return;
    const links = this.vitrineLinks(userId);
    this.openModal(`
      <button class="modal-close" onclick="App.closeModal()">✕</button>
      <h3>Partager ma vitrine</h3>
      <p class="sub">Diffusez votre lien partout pour attirer plus de clients.</p>
      <div class="share-grid">
        <a class="share-opt wa" href="${links.wa}" target="_blank" rel="noopener">${this.ICONS.wa} WhatsApp</a>
        <a class="share-opt fb" href="${links.fb}" target="_blank" rel="noopener">${this.ICONS.fb} Facebook</a>
        <a class="share-opt x" href="${links.x}" target="_blank" rel="noopener">${this.ICONS.x} X (Twitter)</a>
        <button class="share-opt copy" onclick="App.copyVitrineLink('${userId}')">${this.ICONS.link} Copier le lien</button>
      </div>
      <div class="share-link-box" onclick="App.copyVitrineLink('${userId}')" title="Cliquer pour copier">${links.url}</div>
    `);
  },
  copyVitrineLink(userId){
    const links = this.vitrineLinks(userId);
    if(!links) return;
    const url = links.url;
    const ok = ()=>this.toast('Lien de vitrine copié dans le presse-papiers ✅');
    const fallback = ()=>{
      try{
        const ta = document.createElement('textarea');
        ta.value = url; ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0;';
        document.body.appendChild(ta); ta.focus(); ta.select();
        const success = document.execCommand('copy');
        document.body.removeChild(ta);
        if(success) ok(); else this.toast('Copie impossible — sélectionnez le lien affiché.');
      }catch(e){ this.toast('Copie impossible — sélectionnez le lien affiché.'); }
    };
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(url).then(ok).catch(fallback);
    } else { fallback(); }
  },
  /* Les 5 articles supplémentaires du Pack Prospection : les annonces les plus vues de la plateforme (hors celles du vendeur) */
  vitrineBonusAds(userId){
    return this.state.ads
      .filter(a=>this.isPublicAd(a) && a.sellerId!==userId)
      .sort((a,b)=>(b.views||0)-(a.views||0))
      .slice(0,5);
  },
  sellerValidAds(userId){
    return this.state.ads.filter(a=>a.sellerId===userId && this.isPublicAd(a));
  },
  openVitrineSpace(){
    this.requireAuth(()=>this.go('account','annonceur'));
  },
  toggleVitrinePack(on){
    this.state.vitrinePackOn = on;
    this.toast(on ? 'Pack +5 activé : 5 articles supplémentaires affichés sur votre vitrine ✅' : 'Pack +5 désactivé : votre vitrine n\'affiche plus que vos annonces.');
    this.go('account','annonceur');
  },
  renderVitrine(userId){
    const user = this.userById(userId);
    if(!user){
      document.getElementById('app').innerHTML = `<div class="empty-state"><div class="emoji">🏬</div><p>Vitrine introuvable. Le lien est peut-être incorrect.</p><button class="btn-primary" onclick="App.go('home')">Retour à l'accueil</button></div>`;
      return;
    }
    const myAds = this.sellerValidAds(userId).sort((a,b)=>b.createdAt-a.createdAt);
    const totalViews = myAds.reduce((s,a)=>s+(a.views||0),0);
    const initials = user.name.split(' ').map(n=>n[0]).slice(0,2).join('');
    const bonus = this.state.vitrinePackOn ? this.vitrineBonusAds(userId) : [];
    const waPhone = user.phone ? user.phone.replace(/\s/g,'') : '';
    const waContact = waPhone ? 'https://wa.me/221' + waPhone + '?text=' + encodeURIComponent(`Bonjour ${user.name}, je vous contacte via votre vitrine Airbubess.`) : '';

    document.getElementById('app').innerHTML = `
      <section class="vitrine-hero">
        <div class="vitrine-hero-inner">
          <div class="vitrine-avatar">${initials}</div>
          <div class="vitrine-id">
            <div class="vitrine-name">${this.escapeHtml(user.name)} ${user.type==='pro' ? '<span class="vitrine-pro-badge">Boutique Pro</span>' : '<span class="vitrine-pro-badge particulier">Vendeur</span>'}</div>
            <div class="vitrine-desc">${this.escapeHtml(user.shopDesc || 'Vendeur sur Airbubess — retrouvez toutes mes annonces sur cette vitrine.')}</div>
            <div class="vitrine-stats">
              <span>📦 ${myAds.length} annonce${myAds.length>1?'s':''} en ligne</span>
              <span>👁️ ${new Intl.NumberFormat('fr-FR').format(totalViews)} vues cumulées</span>
              <span>✔ Vendeur actif</span>
            </div>
          </div>
          <div class="vitrine-actions">
            ${waContact ? `<a class="vitrine-btn wa" href="${waContact}" target="_blank" rel="noopener">${this.ICONS.wa} WhatsApp</a>` : ''}
            <button class="vitrine-btn ghost" onclick="App.shareVitrine('${user.id}')">↗ Partager cette vitrine</button>
          </div>
        </div>
      </section>
      <div class="section-title"><h2>Annonces de ${this.escapeHtml(user.name)}</h2></div>
      ${myAds.length ? `<div class="listing-grid">${myAds.map(a=>this.adCardHTML(a)).join('')}</div>`
        : `<div class="empty-state"><div class="emoji">📦</div><p>Aucune annonce en ligne pour le moment.</p></div>`}
      ${bonus.length ? `
        <div class="bonus-band">
          <div class="bonus-band-head">
            <span class="bonus-flag">🚀 Pack Prospection +5</span>
            <h2>5 articles supplémentaires pour aller plus loin</h2>
            <p>Une sélection Airbubess offerte à ce vendeur pour enrichir sa vitrine et maximiser sa prospection.</p>
          </div>
          <div class="listing-grid">${bonus.map(a=>this.adCardHTML(a)).join('')}</div>
        </div>` : ''}
      <div class="vitrine-footer-note">✔ Vitrine officielle Airbubess partagée par le vendeur · <a onclick="App.go('home')" style="cursor:pointer;text-decoration:underline;">Publiez vos annonces sur Airbubess</a></div>
    `;
    this.refreshFavCount();
  },

  /* ---------- SIGNALEMENT ---------- */
  openReportModal(adId){
    const safeId = this.escapeHtml(adId);
    this.openModal(`
      <button class="modal-close" onclick="App.closeModal()">✕</button>
      <h3>🚩 Signaler cette annonce</h3>
      <p class="sub">Aidez-nous à garder Airbubess sûr pour tous.</p>
      <div class="report-reasons">
        <label><input type="radio" name="reportReason" value="Arnaque / Fraude" checked> Arnaque / Fraude</label>
        <label><input type="radio" name="reportReason" value="Contenu interdit"> Contenu interdit</label>
        <label><input type="radio" name="reportReason" value="Annonce en double"> Annonce en double</label>
        <label><input type="radio" name="reportReason" value="Produit déjà vendu"> Produit déjà vendu</label>
        <label><input type="radio" name="reportReason" value="Autre"> Autre</label>
      </div>
      <div class="form-row" style="margin-top:12px;">
        <textarea id="reportMsg" placeholder="Commentaire / précisions (optionnel)"></textarea>
      </div>
      <button class="btn-primary" id="btnSubmitReport" style="width:100%;" onclick="App.submitReport('${safeId}')">Envoyer le signalement</button>
    `);
  },
  async submitReport(adId){
    const reasonEl = document.querySelector('input[name="reportReason"]:checked');
    const reason = String((reasonEl && reasonEl.value) || 'Autre').slice(0, 160);
    const details = String((document.getElementById('reportMsg') && document.getElementById('reportMsg').value) || '').trim().slice(0, 1500);
    const btn = document.getElementById('btnSubmitReport');
    if(btn){ btn.disabled = true; btn.textContent = '⏳ Envoi en cours...'; }
    const localRep = {
      id: this.uid('rep'),
      adId,
      reason,
      message: details,
      details,
      reporterName: this.state.currentUser ? this.state.currentUser.name : 'Utilisateur anonyme',
      createdAt: Date.now(),
      resolved: false,
      source: 'local'
    };
    let saved = false;
    if(this.isDirectSupabaseReady()){
      try{
        // Enregistrement prioritaire dans public.ad_reports (ad_id, reason, details)
        const adRepRes = await this.sbRestFetch('/ad_reports', {
          method:'POST',
          headers:{ 'Prefer':'return=representation' },
          body: JSON.stringify({
            ad_id: adId,
            reason,
            details
          })
        });
        if(adRepRes.ok){
          const row = Array.isArray(adRepRes.data) && adRepRes.data[0] ? adRepRes.data[0] : null;
          this.state.reports.unshift({
            id: (row && row.id) || localRep.id,
            adId,
            reason,
            message: details,
            details,
            reporterName: localRep.reporterName,
            createdAt: row && row.created_at ? new Date(row.created_at).getTime() : Date.now(),
            resolved: false,
            source: 'ad_reports'
          });
          saved = true;
        } else {
          // Repli sur la table public.reports si ad_reports n'existe pas encore
          const repRow = {
            id: this.sbGenId('rep'),
            ad_id: adId,
            reporter_id: this.state.currentUser?.id || null,
            reporter_name: localRep.reporterName,
            reason,
            message: details,
            resolved: false
          };
          const res = await this.sbRestFetch('/reports', {
            method:'POST',
            headers:{ 'Prefer':'return=representation' },
            body: JSON.stringify(repRow)
          });
          if(res.ok && Array.isArray(res.data) && res.data[0]){
            this.state.reports.unshift({
              id: res.data[0].id,
              adId: res.data[0].ad_id,
              reason: res.data[0].reason,
              message: res.data[0].message,
              details: res.data[0].message,
              reporterName: res.data[0].reporter_name,
              createdAt: res.data[0].created_at ? new Date(res.data[0].created_at).getTime() : Date.now(),
              resolved: Boolean(res.data[0].resolved),
              source: 'reports'
            });
            saved = true;
          }
        }
      }catch(e){}
    } else if(this.state.supabaseEnabled){
      try{
        const r = await fetch('/api/reports', { method:'POST', headers: this.authHeaders(false), body: JSON.stringify({ adId, reason, message: details, details }) });
        const d = await r.json().catch(()=>null);
        if(d && d.ok && d.report){ this.state.reports.unshift(d.report); saved = true; }
      }catch(e){}
    }
    if(!saved) this.state.reports.unshift(localRep);
    this.closeModal();
    this.toast("✅ Signalement envoyé, merci ! Notre équipe va l'examiner.");
  },
  async loadAdminAdReports(){
    if(!this.isDirectSupabaseReady() || !this.state.adminToken) return;
    try{
      let rows = null;
      const rpcRes = await this.sbRpc('admin_list_ad_reports', { p_token: this.state.adminToken });
      if(rpcRes.ok && rpcRes.data && rpcRes.data.ok && Array.isArray(rpcRes.data.reports)){
        rows = rpcRes.data.reports;
      } else {
        const restRes = await this.sbRestFetch('/ad_reports?select=id,ad_id,reason,details,resolved,created_at&resolved=eq.false&order=created_at.desc&limit=200', { method:'GET' }, Boolean(this.state.userToken));
        if(restRes.ok && Array.isArray(restRes.data)) rows = restRes.data;
      }
      if(Array.isArray(rows)){
        const existingIds = new Set(this.state.reports.map(x => String(x.id)));
        const mapped = rows.map(r => ({
          id: r.id,
          adId: r.ad_id,
          reason: r.reason || 'Autre',
          message: r.details || '',
          details: r.details || '',
          reporterName: 'Visiteur',
          createdAt: r.created_at ? new Date(r.created_at).getTime() : Date.now(),
          resolved: Boolean(r.resolved),
          source: 'ad_reports'
        }));
        const nonAdReports = this.state.reports.filter(x => x.source !== 'ad_reports' && !existingIds.has('dup'));
        // Merge without duplicating ids
        const seen = new Set();
        const merged = [];
        [...mapped, ...nonAdReports].forEach(item => {
          const k = String(item.source || 'reports') + ':' + String(item.id);
          if(seen.has(k)) return;
          seen.add(k);
          merged.push(item);
        });
        this.state.reports = merged.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      }
    }catch(_){}
  },

  /* ---------- AUTHENTIFICATION / OTP SIMULÉ ---------- */
  onAccountClick(){
    if(this.state.currentUser) this.go('account');
    else this.openLoginModal();
  },
  requireAuth(onSuccess){
    if(this.state.currentUser){ onSuccess(); return; }
    this.openLoginModal(onSuccess);
  },
  openLoginModal(onSuccess){
    this.state.otp = { method:'phone', contact:'', code:'', onSuccess: onSuccess||null };
    if(this.state.authMode === 'forgot') this.state.authMode = 'login';
    this.renderLoginModal();
  },
  renderLoginModal(){
    if(this.state.supabaseEnabled || (this.state.authMode === 'forgot' && this.isDirectSupabaseReady())){
      const mode = this.state.authMode || 'login';
      if(mode === 'forgot'){
        const prefill = this.escapeHtml(this.state.forgotEmail || '');
        this.openModal(`
          <button class="modal-close" onclick="App.closeModal()">✕</button>
          <h3>Mot de passe oublié</h3>
          <p class="sub">Saisissez l'adresse email associée à votre compte pour recevoir un lien de réinitialisation.</p>
          <div class="form-row">
            <label for="sbForgotEmail">Adresse email</label>
            <input type="email" id="sbForgotEmail" value="${prefill}" placeholder="vous@exemple.com" onkeydown="if(event.key==='Enter')App.submitPasswordReset()">
          </div>
          <div id="sbForgotErr" class="adm-err" style="display:none;"></div>
          <div id="sbForgotOk" class="auth-success" style="display:none;"></div>
          <button class="btn-primary" id="sbForgotBtn" style="width:100%;" onclick="App.submitPasswordReset()">Envoyer le lien de réinitialisation</button>
          <div class="auth-back-row">
            <button type="button" class="auth-forgot-link" onclick="App.setSupabaseAuthMode('login')">← Retour à la connexion</button>
          </div>
        `);
        setTimeout(()=>{ document.getElementById('sbForgotEmail')?.focus(); }, 60);
        return;
      }
      this.openModal(`
        <button class="modal-close" onclick="App.closeModal()">✕</button>
        <h3>${mode==='signup' ? 'Créer un compte' : 'Se connecter'}</h3>
        <p class="sub">${mode==='signup' ? 'Inscrivez-vous pour publier et gérer vos annonces.' : 'Connectez-vous à votre compte Airbubess.'}</p>
        <div class="auth-method-tabs">
          <button class="auth-tab ${mode==='login'?'active':''}" onclick="App.setSupabaseAuthMode('login')">Connexion</button>
          <button class="auth-tab ${mode==='signup'?'active':''}" onclick="App.setSupabaseAuthMode('signup')">Inscription</button>
        </div>
        ${mode==='signup' ? `
        <div class="form-row">
          <label>Nom complet / Boutique</label>
          <input type="text" id="sbAuthName" placeholder="Ex : Moussa Diop">
        </div>
        <div class="form-row">
          <label>Téléphone</label>
          <input type="tel" id="sbAuthPhone" placeholder="77 123 45 67">
        </div>
        <div class="form-row">
          <label>Type de compte</label>
          <div class="radio-cards">
            <label><input type="radio" name="sbAccType" value="particulier" checked><span>👤 Particulier</span></label>
            <label><input type="radio" name="sbAccType" value="pro"><span>🏪 Boutique Pro</span></label>
          </div>
        </div>` : ''}
        <div class="form-row">
          <label>Adresse email</label>
          <input type="email" id="sbAuthEmail" placeholder="vous@exemple.com" onkeydown="if(event.key==='Enter')App.submitSupabaseAuth()">
        </div>
        <div class="form-row">
          <label>Mot de passe</label>
          <input type="password" id="sbAuthPass" placeholder="Minimum 6 caractères" onkeydown="if(event.key==='Enter')App.submitSupabaseAuth()">
        </div>
        ${mode==='login' ? `<div class="auth-forgot-row"><button type="button" class="auth-forgot-link" onclick="App.openForgotPassword()">Mot de passe oublié ?</button></div>` : ''}
        <div id="sbAuthErr" class="adm-err" style="display:none;"></div>
        <button class="btn-primary" id="sbAuthBtn" style="width:100%;" onclick="App.submitSupabaseAuth()">${mode==='signup' ? "S'inscrire" : 'Se connecter'}</button>
      `);
      return;
    }
    const m = this.state.otp.method;
    this.openModal(`
      <button class="modal-close" onclick="App.closeModal()">✕</button>
      <h3>Se connecter / S'inscrire</h3>
      <p class="sub">Choisissez comment recevoir votre code de vérification (simulé).</p>
      <div class="auth-method-tabs">
        <button class="auth-tab ${m==='phone'?'active':''}" onclick="App.setAuthMethod('phone')">📱 Téléphone</button>
        <button class="auth-tab ${m==='email'?'active':''}" onclick="App.setAuthMethod('email')">✉️ Email</button>
      </div>
      ${m==='phone' ? `
      <div class="form-row">
        <label>Numéro de téléphone</label>
        <input type="tel" id="otpContact" placeholder="77 123 45 67" value="">
        <div class="hint" style="margin-top:6px;">Astuce démo : essayez 77 123 45 67 (Moussa Diop) ou tout autre numéro.</div>
      </div>` : `
      <div class="form-row">
        <label>Adresse email</label>
        <input type="email" id="otpContact" placeholder="vous@exemple.com" value="">
        <div class="hint" style="margin-top:6px;">Astuce démo : essayez moussa.diop@example.sn ou toute autre adresse email.</div>
      </div>`}
      <button class="btn-primary" style="width:100%;" onclick="App.sendOtp()">Envoyer le code</button>
    `);
  },
  setSupabaseAuthMode(mode){
    this.state.authMode = mode;
    this.renderLoginModal();
  },
  openForgotPassword(){
    const typed = (document.getElementById('sbAuthEmail')?.value || '').trim();
    if(typed) this.state.forgotEmail = typed;
    if(this.isDirectSupabaseReady()) this.state.supabaseEnabled = true;
    this.state.authMode = 'forgot';
    this.renderLoginModal();
  },
  async submitPasswordReset(){
    const email = (document.getElementById('sbForgotEmail')?.value || '').trim();
    const err = document.getElementById('sbForgotErr');
    const ok = document.getElementById('sbForgotOk');
    const btn = document.getElementById('sbForgotBtn');
    if(!err || !ok || !btn) return;
    err.style.display = 'none';
    ok.style.display = 'none';
    if(!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      err.textContent = 'Veuillez saisir une adresse email valide.';
      err.style.display = 'block';
      return;
    }
    this.state.forgotEmail = email;
    if(!this.isDirectSupabaseReady()){
      err.textContent = 'Supabase Auth n’est pas encore configuré sur cet hébergement.';
      err.style.display = 'block';
      return;
    }
    btn.disabled = true;
    btn.textContent = '⏳ Envoi en cours…';
    try{
      const redirectTo = 'https://airbubess.vercel.app';
      const res = await this.sbAuthFetch('/recover?redirect_to=' + encodeURIComponent(redirectTo), {
        method: 'POST',
        body: JSON.stringify({ email })
      });
      if(!res.ok){
        const rawMsg = String(res.data?.error_description || res.data?.msg || res.data?.message || res.data?.error || '').toLowerCase();
        if(res.status === 429 || rawMsg.includes('rate limit')){
          err.textContent = 'Trop de demandes. Patientez quelques instants avant de réessayer.';
        } else {
          err.textContent = res.data?.msg || res.data?.error_description || res.data?.message || "Impossible d'envoyer l'email de réinitialisation.";
        }
        err.style.display = 'block';
        return;
      }
      ok.textContent = "Un email de réinitialisation vient d'être envoyé. Vérifiez votre boîte de réception ou vos spams.";
      ok.style.display = 'block';
      this.toast("✉️ Un email de réinitialisation vient d'être envoyé.");
    }catch(_){
      err.textContent = 'Erreur réseau. Vérifiez votre connexion internet et réessayez.';
      err.style.display = 'block';
    } finally {
      btn.disabled = false;
      btn.textContent = 'Envoyer le lien de réinitialisation';
    }
  },
  hasRecoveryHashOrQuery(){
    const rawHash = (window.location.hash || '').replace(/^#/, '');
    const rawSearch = (window.location.search || '').replace(/^\?/, '');
    return /(?:^|&)type=recovery(?:&|$)/.test(rawHash)
      || /(?:^|&)type=recovery(?:&|$)/.test(rawSearch)
      || /(?:^|&)error_code=otp_expired(?:&|$)/.test(rawHash)
      || /(?:^|&)error_code=otp_expired(?:&|$)/.test(rawSearch);
  },
  checkAuthRecoveryCallback(){
    try{
      const rawHash = (window.location.hash || '').replace(/^#/, '');
      const rawSearch = (window.location.search || '').replace(/^\?/, '');
      const hashParams = new URLSearchParams(rawHash);
      const searchParams = new URLSearchParams(rawSearch);

      const errCode = hashParams.get('error_code') || searchParams.get('error_code') || '';
      const errDesc = hashParams.get('error_description') || searchParams.get('error_description') || '';
      if(errCode === 'otp_expired' || (errDesc && errDesc.toLowerCase().includes('expired'))){
        try{ history.replaceState(null, '', window.location.pathname); }catch(_){}
        this.route();
        setTimeout(()=>{
          this.toast('⚠️ Ce lien de réinitialisation a expiré ou est invalide. Demandez-en un nouveau.', 5500);
          this.openForgotPassword();
        }, 180);
        return true;
      }

      const hashType = hashParams.get('type') || '';
      const queryType = searchParams.get('type') || '';
      const accessToken = hashParams.get('access_token') || searchParams.get('access_token') || '';
      const tokenHash = searchParams.get('token_hash') || hashParams.get('token_hash') || '';

      // Cas 1 : flux implicite standard Supabase Auth (#access_token=...&type=recovery)
      if((hashType === 'recovery' || queryType === 'recovery') && accessToken){
        this.state.recoveryToken = accessToken;
        try{ history.replaceState(null, '', window.location.pathname); }catch(_){}
        this.route();
        setTimeout(()=>this.openPasswordRecoveryModal(), 120);
        return true;
      }

      // Cas 2 : flux token_hash (?type=recovery&token_hash=...)
      if((queryType === 'recovery' || hashType === 'recovery') && tokenHash && this.isDirectSupabaseReady()){
        try{ history.replaceState(null, '', window.location.pathname); }catch(_){}
        this.route();
        (async ()=>{
          try{
            const res = await this.sbAuthFetch('/verify', {
              method: 'POST',
              body: JSON.stringify({ type: 'recovery', token_hash: tokenHash })
            });
            const verifiedToken = res.data?.access_token || res.data?.session?.access_token || null;
            if(res.ok && verifiedToken){
              this.state.recoveryToken = verifiedToken;
              this.openPasswordRecoveryModal();
            } else {
              this.toast('⚠️ Lien de réinitialisation expiré ou invalide. Demandez-en un nouveau.', 5500);
              this.openForgotPassword();
            }
          }catch(_){
            this.toast('⚠️ Impossible de vérifier le lien de réinitialisation.', 5000);
          }
        })();
        return true;
      }
    }catch(_){}
    return false;
  },
  toggleRecoveryPassVisibility(){
    const inp = document.getElementById('sbRecoveryNewPass');
    if(!inp) return;
    inp.type = inp.type === 'password' ? 'text' : 'password';
  },
  openPasswordRecoveryModal(){
    this.openModal(`
      <button class="modal-close" onclick="App.closeModal()">✕</button>
      <h3>Choisir un nouveau mot de passe</h3>
      <p class="sub">Saisissez votre nouveau mot de passe (minimum 6 caractères) pour sécuriser votre compte Airbubess.</p>
      <div class="form-row">
        <label for="sbRecoveryNewPass">Nouveau mot de passe</label>
        <div class="adm-pass-wrap">
          <input type="password" id="sbRecoveryNewPass" placeholder="Minimum 6 caractères" minlength="6" onkeydown="if(event.key==='Enter')App.submitNewPassword()">
          <button type="button" class="adm-eye" title="Afficher / masquer" onclick="App.toggleRecoveryPassVisibility()">👁️</button>
        </div>
      </div>
      <div id="sbRecoveryErr" class="adm-err" style="display:none;"></div>
      <div id="sbRecoveryOk" class="auth-success" style="display:none;"></div>
      <button class="btn-primary" id="sbRecoveryBtn" style="width:100%;" onclick="App.submitNewPassword()">Enregistrer</button>
    `);
    setTimeout(()=>{ document.getElementById('sbRecoveryNewPass')?.focus(); }, 60);
  },
  async submitNewPassword(){
    const newPassword = document.getElementById('sbRecoveryNewPass')?.value || '';
    const err = document.getElementById('sbRecoveryErr');
    const ok = document.getElementById('sbRecoveryOk');
    const btn = document.getElementById('sbRecoveryBtn');
    if(!err || !btn) return;
    err.style.display = 'none';
    if(ok) ok.style.display = 'none';
    if(newPassword.length < 6){
      err.textContent = 'Le mot de passe doit contenir au moins 6 caractères.';
      err.style.display = 'block';
      return;
    }
    const token = this.state.recoveryToken || this.state.userToken;
    if(!token || !this.isDirectSupabaseReady()){
      err.textContent = 'Session de réinitialisation expirée ou invalide. Demandez un nouveau lien.';
      err.style.display = 'block';
      return;
    }
    btn.disabled = true;
    btn.textContent = '⏳ Enregistrement…';
    let succeeded = false;
    try{
      const res = await this.sbAuthFetch('/user', {
        method: 'PUT',
        body: JSON.stringify({ password: newPassword })
      }, token);
      if(!res.ok){
        const rawMsg = String(res.data?.error_description || res.data?.msg || res.data?.message || res.data?.error || '').toLowerCase();
        if(rawMsg.includes('same password') || rawMsg.includes('different from the old')){
          err.textContent = 'Le nouveau mot de passe doit être différent de l’ancien.';
        } else if(res.status === 401 || rawMsg.includes('jwt') || rawMsg.includes('expired')){
          err.textContent = 'Ce lien de réinitialisation a expiré. Demandez-en un nouveau.';
        } else if(rawMsg.includes('password')){
          err.textContent = 'Le mot de passe doit contenir au moins 6 caractères.';
        } else {
          err.textContent = res.data?.msg || res.data?.error_description || res.data?.message || 'Impossible de mettre à jour le mot de passe.';
        }
        err.style.display = 'block';
        return;
      }
      succeeded = true;
      this.state.recoveryToken = null;
      this.state.authMode = 'login';
      // Connecte automatiquement l'utilisateur avec son profil mis à jour si disponible
      const authUser = res.data?.user || res.data;
      if(authUser && authUser.id){
        try{
          const profileRow = await this.sbFetchOwnProfile(authUser.id, {
            email: authUser.email || '',
            name: authUser.user_metadata?.name || (authUser.email || 'Utilisateur').split('@')[0],
            phone: authUser.user_metadata?.phone || '',
            type: authUser.user_metadata?.type || 'particulier'
          }, token);
          if(profileRow && !profileRow.blocked){
            const mappedUser = this.sbMapProfile(profileRow);
            this.state.supabaseEnabled = true;
            this.state.userToken = token;
            this.state.currentUser = mappedUser;
            if(!this.state.users.some(u=>u.id===mappedUser.id)) this.state.users.push(mappedUser);
            const accLbl = document.getElementById('accountLabel');
            if(accLbl) accLbl.textContent = (mappedUser.name||'Compte').split(' ')[0];
            this.loadUserSessionData().catch(()=>{});
          }
        }catch(_){}
      }
      if(ok){
        ok.textContent = '✅ Votre mot de passe a été mis à jour avec succès !';
        ok.style.display = 'block';
      }
      btn.textContent = 'Enregistré ✓';
      this.toast('✅ Votre mot de passe a été mis à jour avec succès !', 5000);
      setTimeout(()=>this.closeModal(), 1200);
    }catch(_){
      err.textContent = 'Erreur réseau. Vérifiez votre connexion internet et réessayez.';
      err.style.display = 'block';
    } finally {
      if(!succeeded){
        btn.disabled = false;
        btn.textContent = 'Enregistrer';
      }
    }
  },
  async submitSupabaseAuth(){
    const mode = this.state.authMode || 'login';
    const email = (document.getElementById('sbAuthEmail')?.value || '').trim();
    const password = document.getElementById('sbAuthPass')?.value || '';
    const err = document.getElementById('sbAuthErr');
    const btn = document.getElementById('sbAuthBtn');
    if(!err || !btn) return;
    err.style.background = '';
    err.style.borderColor = '';
    err.style.color = '';
    if(!email || !password){
      err.textContent = 'Veuillez renseigner votre email et votre mot de passe.';
      err.style.display = 'block';
      return;
    }
    if(mode === 'signup' && password.length < 6){
      err.textContent = 'Le mot de passe doit contenir au moins 6 caractères.';
      err.style.display = 'block';
      return;
    }
    const payload = { email, password };
    if(mode === 'signup'){
      const name = (document.getElementById('sbAuthName')?.value || '').trim();
      const phone = (document.getElementById('sbAuthPhone')?.value || '').trim();
      const type = document.querySelector('input[name="sbAccType"]:checked')?.value || 'particulier';
      if(!name){ err.textContent = 'Veuillez renseigner votre nom.'; err.style.display = 'block'; return; }
      payload.name = name;
      payload.phone = phone;
      payload.type = type;
    }
    btn.disabled = true;
    btn.textContent = mode === 'signup' ? '⏳ Création du compte…' : '⏳ Connexion…';
    try{
      if(this.isDirectSupabaseReady()){
        const authRes = mode === 'signup'
          ? await this.sbAuthFetch('/signup', {
              method: 'POST',
              body: JSON.stringify({
                email: payload.email,
                password: payload.password,
                data: {
                  name: payload.name,
                  phone: payload.phone,
                  type: payload.type
                }
              })
            })
          : await this.sbAuthFetch('/token?grant_type=password', {
              method: 'POST',
              body: JSON.stringify({
                email: payload.email,
                password: payload.password
              })
            });

        if(!authRes.ok){
          const rawMsg = String(authRes.data?.error_description || authRes.data?.msg || authRes.data?.message || authRes.data?.error || '').toLowerCase();
          if(rawMsg.includes('invalid login credentials') || rawMsg.includes('invalid_credentials')){
            err.textContent = 'Email ou mot de passe incorrect.';
          } else if(rawMsg.includes('email not confirmed')){
            err.textContent = '✉️ Votre adresse email n’est pas encore confirmée. Vérifiez votre boîte mail.';
          } else if(rawMsg.includes('already registered') || rawMsg.includes('user_already_exists') || rawMsg.includes('already exists')){
            err.textContent = 'Un compte existe déjà avec cette adresse email. Connectez-vous.';
          } else if(rawMsg.includes('password')){
            err.textContent = 'Le mot de passe doit contenir au moins 6 caractères.';
          } else if(rawMsg.includes('rate limit') || authRes.status === 429){
            err.textContent = 'Trop de tentatives. Patientez quelques instants puis réessayez.';
          } else if(rawMsg.includes('signups not allowed')){
            err.textContent = 'Les inscriptions par email sont actuellement désactivées dans Supabase Auth.';
          } else if(rawMsg.includes('invalid') && rawMsg.includes('email')){
            err.textContent = 'Adresse email invalide.';
          } else {
            err.textContent = authRes.data?.msg || authRes.data?.error_description || authRes.data?.message || 'Impossible de vous authentifier.';
          }
          err.style.display = 'block';
          btn.disabled = false;
          btn.textContent = mode==='signup' ? "S'inscrire" : 'Se connecter';
          return;
        }

        const authData = authRes.data || {};
        const token = authData.access_token || authData.session?.access_token || null;
        const authUser = authData.user || authData.session?.user || null;

        if(mode === 'signup' && !token){
          err.style.background = '#EBF8FF';
          err.style.borderColor = '#90CDF4';
          err.style.color = '#1A365D';
          err.textContent = '✉️ Compte créé ! Vérifiez votre boîte mail pour confirmer votre adresse puis connectez-vous.';
          err.style.display = 'block';
          btn.disabled = false;
          btn.textContent = "S'inscrire";
          return;
        }
        if(!token || !authUser?.id){
          err.textContent = 'Impossible de récupérer votre session Supabase.';
          err.style.display = 'block';
          btn.disabled = false;
          btn.textContent = mode==='signup' ? "S'inscrire" : 'Se connecter';
          return;
        }

        const meta = authUser.user_metadata || {};
        const profileRow = await this.sbFetchOwnProfile(authUser.id, {
          email: authUser.email || payload.email,
          name: payload.name || meta.name || (authUser.email || payload.email).split('@')[0],
          phone: payload.phone || meta.phone || '',
          type: payload.type || meta.type || 'particulier'
        }, token);

        if(profileRow && profileRow.blocked){
          await this.sbAuthFetch('/logout', { method:'POST' }, token).catch(()=>{});
          err.textContent = "Ce compte a été bloqué par l'administration.";
          err.style.display = 'block';
          btn.disabled = false;
          btn.textContent = mode==='signup' ? "S'inscrire" : 'Se connecter';
          return;
        }

        const mappedUser = profileRow
          ? this.sbMapProfile(profileRow)
          : {
              id: authUser.id,
              name: payload.name || meta.name || (authUser.email || payload.email).split('@')[0],
              phone: payload.phone || meta.phone || '',
              email: authUser.email || payload.email,
              type: (payload.type || meta.type) === 'pro' ? 'pro' : 'particulier',
              role: 'user',
              blocked: false,
              shopDesc: '',
              vitrinePackOn: true,
              vitrineShares: 0
            };

        this.state.supabaseEnabled = true;
        this.state.userToken = token;
        this.state.currentUser = mappedUser;
        if(!this.state.users.some(u=>u.id===mappedUser.id)) this.state.users.push(mappedUser);
        document.getElementById('accountLabel').textContent = (mappedUser.name||'Compte').split(' ')[0];
        this.closeModal();
        this.toast(`✅ Connecté avec succès. Bienvenue ${mappedUser.name} !`);
        this._notifSeen = new Set();
        await this.loadUserSessionData();
        this.askPushPermission();
        this.pollNotifs();
        if(this.state.otp && this.state.otp.onSuccess) this.state.otp.onSuccess();
        return;
      }

      const r = await fetch(mode==='signup' ? '/api/auth/signup' : '/api/auth/login', {
        method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload)
      });
      const d = await r.json();
      if(!d || !d.ok){
        err.textContent = d?.error==='account_blocked'
          ? "Ce compte a été bloqué par l'administration."
          : d?.error==='weak_password'
          ? 'Le mot de passe doit contenir au moins 6 caractères.'
          : d?.error==='invalid_credentials'
          ? 'Email ou mot de passe incorrect.'
          : (d?.error || 'Impossible de vous authentifier.');
        err.style.display = 'block';
        btn.disabled = false;
        btn.textContent = mode==='signup' ? "S'inscrire" : 'Se connecter';
        return;
      }
      if(d.needsEmailConfirm){
        err.style.background = '#EBF8FF';
        err.style.borderColor = '#90CDF4';
        err.style.color = '#1A365D';
        err.textContent = '✉️ Compte créé ! Vérifiez votre boîte mail pour confirmer votre adresse puis connectez-vous.';
        err.style.display = 'block';
        btn.disabled = false;
        btn.textContent = "S'inscrire";
        return;
      }
      this.state.userToken = d.token;
      this.state.currentUser = d.user;
      if(!this.state.users.some(u=>u.id===d.user.id)) this.state.users.push(d.user);
      document.getElementById('accountLabel').textContent = (d.user.name||'Compte').split(' ')[0];
      this.closeModal();
      this.toast(`✅ Connecté avec succès. Bienvenue ${d.user.name} !`);
      this._notifSeen = new Set();
      await this.loadUserSessionData();
      this.askPushPermission();
      this.pollNotifs();
      this.connectNotifStream();
      if(this.state.otp && this.state.otp.onSuccess) this.state.otp.onSuccess();
    }catch(e){
      err.textContent = '⚠️ Impossible de joindre Supabase. Vérifiez votre connexion internet et vos variables Netlify.';
      err.style.display = 'block';
      btn.disabled = false;
      btn.textContent = mode==='signup' ? "S'inscrire" : 'Se connecter';
    }
  },
  setAuthMethod(method){
    this.state.otp.method = method;
    this.renderLoginModal();
  },
  sendOtp(){
    const contact = document.getElementById('otpContact').value.trim();
    const method = this.state.otp.method;
    if(!contact){ this.toast(method==='email' ? 'Veuillez entrer une adresse email.' : 'Veuillez entrer un numéro de téléphone.'); return; }
    if(method==='email'){
      if(!isValidEmailFormat(contact)){ this.toast('❌ Adresse email invalide. Format attendu : nom@domaine.com'); return; }
      if(isDisposableEmail(contact)){ this.toast('❌ Les adresses email temporaires/jetables ne sont pas acceptées. Merci d\'utiliser une adresse réelle.'); return; }
    } else {
      if(!isValidSenegalPhone(contact)){ this.toast('❌ Numéro invalide. Utilisez un numéro sénégalais valide (ex : 77 123 45 67).'); return; }
    }
    const code = String(Math.floor(1000 + Math.random()*9000));
    this.state.otp.contact = contact;
    this.state.otp.code = code;
    const channelLabel = method==='email' ? `par email à ${this.escapeHtml(contact)}` : `par SMS au ${this.escapeHtml(contact)}`;
    this.openModal(`
      <button class="modal-close" onclick="App.closeModal()">✕</button>
      <h3>Vérification ${method==='email' ? "de l'adresse email" : 'du numéro'}</h3>
      <p class="sub">Un code à 4 chiffres a été "envoyé" ${channelLabel}.</p>
      <div class="otp-info-box">Code de démonstration (simule ${method==='email' ? "l'email" : 'le SMS'}) : <b>${code}</b></div>
      <div class="otp-boxes">
        <input maxlength="1" class="otpDigit" oninput="App.otpAutoAdvance(this)">
        <input maxlength="1" class="otpDigit" oninput="App.otpAutoAdvance(this)">
        <input maxlength="1" class="otpDigit" oninput="App.otpAutoAdvance(this)">
        <input maxlength="1" class="otpDigit" oninput="App.otpAutoAdvance(this)">
      </div>
      <button class="btn-primary" style="width:100%;" onclick="App.verifyOtp()">Vérifier le code</button>
      <p class="sub" style="text-align:center;margin-top:12px;cursor:pointer;text-decoration:underline;" onclick="App.sendOtp()">Renvoyer le code</p>
    `);
    document.querySelector('.otpDigit').focus();
  },
  otpAutoAdvance(el){
    if(el.value.length===1 && el.nextElementSibling && el.nextElementSibling.classList.contains('otpDigit')) el.nextElementSibling.focus();
  },
  verifyOtp(){
    const digits = [...document.querySelectorAll('.otpDigit')].map(i=>i.value).join('');
    if(digits !== this.state.otp.code){ this.toast('❌ Code incorrect, veuillez réessayer.'); return; }
    const method = this.state.otp.method;
    const contact = this.state.otp.contact;
    let user;
    if(method==='email'){
      user = this.state.users.find(u=>u.email && u.email.toLowerCase() === contact.toLowerCase());
    } else {
      user = this.state.users.find(u=>u.phone && u.phone.replace(/\s/g,'') === contact.replace(/\s/g,''));
    }
    if(!user){
      user = { id:this.uid('u'), name:'Nouvel utilisateur', phone: method==='phone'?contact:'', email: method==='email'?contact:'', type:'particulier', role:'user', blocked:false };
      this.state.users.push(user);
    }
    if(user.blocked){
      this.closeModal();
      this.toast('🚫 Ce compte a été bloqué par l\'administration.');
      return;
    }
    this.state.currentUser = user;
    document.getElementById('accountLabel').textContent = user.name.split(' ')[0];
    this.closeModal();
    this.toast(`✅ Connecté avec succès. Bienvenue ${user.name} !`);
    // 🔔 Active les notifications push + synchronisation immédiate des alertes
    this._notifSeen = new Set();
    this.askPushPermission();
    this.pollNotifs();
    this.connectNotifStream();
    if(this.state.otp.onSuccess) this.state.otp.onSuccess();
  },
  logout(){
    if(this.isDirectSupabaseReady() && this.state.userToken){
      this.sbAuthFetch('/logout', { method:'POST' }, this.state.userToken).catch(()=>{});
    } else if(this.state.supabaseEnabled && this.state.userToken){
      fetch('/api/auth/logout', { method:'POST', headers: this.authHeaders(false) }).catch(()=>{});
    }
    this.state.userToken = null;
    this.state.currentUser = null;
    this.state.favorites = new Set();
    this.refreshFavCount();
    this.state.notifs = [];
    this._notifSeen = new Set();
    this.disconnectNotifStream();
    this.updateNotifBadge();
    document.getElementById('accountLabel').textContent = 'Se connecter';
    this.toast('Vous êtes déconnecté.');
    this.go('home');
  },

  /* ---------- DÉPÔT D'ANNONCE (formulaire dynamique) ---------- */
  VILLE_REGION_MAP: Object.keys(REGIONS).reduce((acc, reg)=>{
    const vs = (REGIONS[reg] && REGIONS[reg].villes) ? Object.keys(REGIONS[reg].villes) : [];
    vs.forEach(v=>{ acc[v] = reg; });
    return acc;
  }, { 'Richard Toll': 'Saint-Louis' }),
  getQuartierPlaceholder(ville, region){
    if(ville === 'Dakar'){
      return 'Ex : Almadies, Plateau, Parcelles Assainies, Ouakam, Yoff, Sacré-Cœur, Liberté 6...';
    }
    const reg = region || this.VILLE_REGION_MAP[ville] || '';
    const list = (reg && ville && REGIONS[reg] && REGIONS[reg].villes && REGIONS[reg].villes[ville]) ? REGIONS[reg].villes[ville] : [];
    if(list.length){
      return `Ex : ${list.slice(0, 5).join(', ')}...`;
    }
    return 'Ex : Centre-ville, Escale, quartier ou commune...';
  },
  POST_ETAT_OPTIONS: ['Neuf', 'Occasion - Comme neuf', 'Occasion - Bon état'],
  renderPostForm(){
    if(!this.state.postDraft){
      const defaultWa = this.state.currentUser && this.state.currentUser.phone ? this.state.currentUser.phone : '';
      this.state.postDraft = {
        step:1, title:'', description:'', price:'', gratuit:false, category:null, subcategory:null,
        region:'', ville:'', quartier:'', etat:'', livraison_disponible:false, deplacement_visite:false, whatsapp:defaultWa,
        photos:[], attrs:{}, sellerType: this.state.currentUser?this.state.currentUser.type:'particulier', shopName:''
      };
    }
    const d = this.state.postDraft;
    const totalSteps = 5;
    let stepHtml = '';

    if(d.step===1){
      stepHtml = `
        <h3>1. Choisissez une catégorie</h3>
        <p class="sub">Sélectionnez la catégorie qui correspond le mieux à votre annonce.</p>
        <div class="cat-pick-grid">
          ${CATEGORIES.map(c=>`<div class="cat-pick ${d.category===c.id?'selected':''}" onclick="App.pickCategory('${c.id}')">
            <div style="font-size:22px;">${c.icon}</div>${c.name}</div>`).join('')}
        </div>
        ${d.category ? `<h4 style="margin-top:22px;">Sous-catégorie</h4>
          <div class="sub-pick-grid">
            ${this.catById(d.category).subs.map(s=>`<div class="sub-pick ${d.subcategory===s.id?'selected':''}" onclick="App.pickSubcategory('${s.id}')">${s.name}</div>`).join('')}
          </div>` : ''}
      `;
    } else if(d.step===2){
      const a = d.attrs || (d.attrs = {});
      const hideEtatEchange = this.shouldHideEtatAndEchange(d.category);
      const showDeplacement = this.shouldShowDeplacementVisite(d.category);
      const isNego = Boolean(a.prixNegociable);
      const isSurDevis = !d.gratuit && Boolean(a.surDevis || a.prixSurDevis);
      const isEchange = !hideEtatEchange && Boolean(a.echangePossible);
      const etatVal = hideEtatEchange ? '' : (d.etat || a.etat || a.etatBien || '');
      const typeAnnonceur = a.typeAnnonceur || (d.sellerType === 'pro' ? 'Professionnel / Boutique' : 'Particulier');
      const livraisonBool = !hideEtatEchange && Boolean(d.livraison_disponible || a.livraison_disponible || a.livraisonDisponible === 'Oui');
      const deplacementBool = showDeplacement && Boolean(d.deplacement_visite || a.deplacement_visite || a.deplacementVisite === 'Oui');
      stepHtml = `
        <h3>2. Détails de l'annonce</h3>
        <div class="form-row">
          <div class="ai-draft-label-row">
            <label for="fldTitle">Titre de l'annonce</label>
            <button type="button" class="ai-draft-btn" id="btnAiDraft" ${this.state.aiDrafting?'disabled':''} onclick="App.generateAdWithAI()">${this.state.aiDrafting?'⏳ Rédaction en cours...':"✨ Rédiger avec l'IA"}</button>
          </div>
          <input type="text" id="fldTitle" value="${this.escapeHtml(d.title)}" placeholder="Ex : Toyota RAV4 2018 full options">
        </div>
        <div id="aiDraftStatus" class="ai-draft-status" role="status" aria-live="polite"></div>
        <div class="form-row">
          <label for="fldDesc">Description</label>
          <textarea id="fldDesc" placeholder="Décrivez votre article ou service en détail...">${this.escapeHtml(d.description)}</textarea>
        </div>
        <div class="form-row">
          <label class="checkbox-row"><input type="checkbox" id="fldGratuit" ${d.gratuit?'checked':''} onchange="App.toggleGratuit(this.checked)"> Cette annonce est gratuite / à donner</label>
        </div>
        <div class="form-row" id="priceRow" style="${d.gratuit?'display:none;':''}">
          <label for="fldPrice" id="fldPriceLabel">Prix (FCFA)${isSurDevis ? ' (optionnel)' : ''}</label>
          <input type="number" id="fldPrice" value="${d.price}" placeholder="${isSurDevis ? 'Optionnel (laisser vide pour « Sur devis »)' : 'Ex : 250000'}">
          <div class="post-pill-row">
            <label class="post-pill ${isNego?'active':''}">
              <input type="checkbox" ${isNego?'checked':''} onchange="App.toggleAttrFlag('prixNegociable', this)">
              <span>💬 Prix négociable</span>
            </label>
            <label class="post-pill ${isSurDevis?'active':''}">
              <input type="checkbox" id="fldSurDevis" ${isSurDevis?'checked':''} onchange="App.toggleSurDevis(this)">
              <span>📝 Prix sur devis / À convenir</span>
            </label>
            ${hideEtatEchange ? '' : `<label class="post-pill ${isEchange?'active':''}">
              <input type="checkbox" ${isEchange?'checked':''} onchange="App.toggleAttrFlag('echangePossible', this)">
              <span>🔄 Échange possible</span>
            </label>`}
          </div>
        </div>
        <h4 class="post-section-title">Informations générales</h4>
        <div class="${hideEtatEchange ? 'form-row' : 'two-col'}">
          ${hideEtatEchange ? '' : `<div class="form-row">
            <label for="fldEtat">État *</label>
            <select id="fldEtat" onchange="App.setDraftEtat(this.value)">
              <option value="">Choisir...</option>
              ${this.POST_ETAT_OPTIONS.map(o=>`<option value="${this.escapeHtml(o)}" ${etatVal===o?'selected':''}>${this.escapeHtml(o)}</option>`).join('')}
            </select>
          </div>`}
          <div class="${hideEtatEchange ? '' : 'form-row'}">
            <label for="fldTypeAnnonceur">Type d'annonceur</label>
            <select id="fldTypeAnnonceur" onchange="App.setAnnonceurType(this.value)">
              <option value="Particulier" ${typeAnnonceur==='Particulier'?'selected':''}>Particulier</option>
              <option value="Professionnel / Boutique" ${typeAnnonceur==='Professionnel / Boutique'?'selected':''}>Professionnel / Boutique</option>
            </select>
          </div>
        </div>
        ${hideEtatEchange ? (showDeplacement ? `<div class="form-row">
          <label class="checkbox-row post-delivery-check">
            <input type="checkbox" id="fldDeplacementVisite" ${deplacementBool?'checked':''} onchange="App.setDraftDeplacement(this.checked)">
            <span>🚗 <b>Déplacement / Visite possible</b></span>
          </label>
        </div>` : '') : `<div class="form-row">
          <label class="checkbox-row post-delivery-check">
            <input type="checkbox" id="fldLivraisonDispo" ${livraisonBool?'checked':''} onchange="App.setDraftLivraison(this.checked)">
            <span>🚚 <b>Livraison disponible</b></span>
          </label>
        </div>`}
        ${this.renderDynamicFieldsHtml(d)}
      `;
    } else if(d.step===3){
      if(!d.region && d.ville) d.region = this.VILLE_REGION_MAP[d.ville] || '';
      const optgroupsHtml = Object.keys(REGIONS).map(reg=>{
        const villes = (REGIONS[reg] && REGIONS[reg].villes) ? Object.keys(REGIONS[reg].villes) : [];
        return `<optgroup label="${this.escapeHtml(reg)}">${villes.map(v=>`<option value="${this.escapeHtml(v)}" ${d.ville===v?'selected':''}>${this.escapeHtml(v)}</option>`).join('')}</optgroup>`;
      }).join('');
      const quartierPh = this.getQuartierPlaceholder(d.ville, d.region);
      stepHtml = `
        <h3>3. Localisation & Contact WhatsApp</h3>
        <div class="two-col">
          <div class="form-row">
            <label for="fldVille">Ville *</label>
            <select id="fldVille" required aria-required="true" onchange="App.setDraftLocation('ville', this.value)">
              <option value="">Choisir une ville / un département...</option>
              ${optgroupsHtml}
            </select>
          </div>
          <div class="form-row">
            <label for="fldQuartier">Quartier / Commune *</label>
            <input type="text" id="fldQuartier" required aria-required="true" value="${this.escapeHtml(d.quartier||'')}" placeholder="${this.escapeHtml(quartierPh)}" oninput="App.state.postDraft.quartier=this.value">
          </div>
        </div>
        <div class="form-row">
          <label for="fldWhatsapp">Numéro WhatsApp * (+221)</label>
          <input type="tel" id="fldWhatsapp" required aria-required="true" value="${this.escapeHtml(d.whatsapp||'')}" placeholder="Ex : +221 77 123 45 67" oninput="App.state.postDraft.whatsapp=this.value">
          <p class="hint" style="margin:4px 0 0;">Obligatoire — les acheteurs vous joindront directement via un bouton vert « Contacter sur WhatsApp ».</p>
        </div>
      `;
    } else if(d.step===4){
      stepHtml = `
        <h3>4. Photos</h3>
        <p class="sub">Ajoutez jusqu'à 8 photos. La première photo sera la photo de couverture.</p>
        <div class="upload-zone" id="dropZone" onclick="document.getElementById('fileInput').click()">
          📷 Cliquez ou glissez-déposez vos photos ici
          <input type="file" id="fileInput" accept="image/*" multiple style="display:none;" onchange="App.handleFiles(this.files)">
        </div>
        <p id="photoStatus" class="hint" style="margin:8px 0 0;min-height:18px;">${this.state.photoCompressing ? '⏳ Compression automatique des photos en cours...' : ''}</p>
        <div class="photo-grid" id="photoGrid">
          ${d.photos.map((p,i)=>`<div class="photo-thumb">
              <img src="${p}">
              ${i===0?'<span class="cover-tag">Couverture</span>':''}
              <button onclick="App.removePhoto(${i})">✕</button>
            </div>`).join('')}
        </div>
      `;
    } else if(d.step===5){
      const cat = this.catById(d.category), sub = this.subById(d.category, d.subcategory);
      const hideProdSummary = this.shouldHideEtatAndEchange(d.category);
      const showDepSummary = this.shouldShowDeplacementVisite(d.category);
      const summaryMeta = [
        (!hideProdSummary && d.etat) ? 'État : ' + d.etat : '',
        (!hideProdSummary && d.livraison_disponible) ? '🚚 Livraison disponible' : '',
        (showDepSummary && d.deplacement_visite) ? '🚗 Déplacement / Visite possible' : '',
        d.whatsapp ? 'WhatsApp : ' + d.whatsapp : '',
        d.couleur ? 'Couleur : ' + d.couleur : '',
        d.matiere ? 'Matière : ' + d.matiere : '',
        d.marque ? 'Marque : ' + d.marque : '',
        d.genre ? 'Genre : ' + d.genre : ''
      ].filter(Boolean).join(' · ');
      stepHtml = `
        <h3>5. Type de compte & récapitulatif</h3>
        <div class="radio-cards">
          <label><input type="radio" name="sellerType" value="particulier" ${d.sellerType==='particulier'?'checked':''} onchange="App.setSellerType('particulier')"><span>👤 Compte particulier</span></label>
          <label><input type="radio" name="sellerType" value="pro" ${d.sellerType==='pro'?'checked':''} onchange="App.setSellerType('pro')"><span>🏪 Boutique Pro</span></label>
        </div>
        ${d.sellerType==='pro' ? `<div class="form-row" style="margin-top:14px;">
          <label>Nom de la boutique</label>
          <input type="text" id="fldShopName" value="${this.escapeHtml(d.shopName)}" placeholder="Ex : Sénégal Auto Plus">
        </div>` : ''}
        <div class="detail-card" style="margin-top:18px;background:var(--bg);">
          <p style="margin:0 0 6px;"><b>${this.escapeHtml(d.title)||'(Titre non renseigné)'}</b></p>
          <p style="margin:0 0 6px;color:var(--text-muted);font-size:13px;">${cat?cat.name:''} ${sub?'› '+sub.name:''}</p>
          <p style="margin:0 0 6px;color:var(--text-muted);font-size:13px;">📍 ${this.escapeHtml([d.quartier, d.ville, d.region].filter(Boolean).join(', '))}</p>
          <p style="margin:0;font-weight:800;color:var(--secondary);">${d.gratuit?'Gratuit':((d.attrs?.surDevis && !Number(d.price||0))?'Sur devis':(d.price?this.fmtPrice(Number(d.price)):'Prix non renseigné'))}${d.attrs?.surDevis && Number(d.price||0)?' · Sur devis / À convenir':''}${d.attrs?.prixNegociable?' · Prix négociable':''}${(!hideProdSummary && d.attrs?.echangePossible)?' · Échange possible':''}</p>
          ${summaryMeta ? `<p style="margin:6px 0 0;color:var(--text-muted);font-size:12.5px;">${this.escapeHtml(summaryMeta)}</p>` : ''}
        </div>
        <p class="hint" style="margin-top:14px;">Vérification automatique instantanée à la publication : les annonces conformes aux règles d'Airbubess sont publiées immédiatement, sinon elles sont soumises à l'équipe de modération (« En attente »).</p>
        <div style="margin-top:12px;">${this.adWarningHTML()}</div>
      `;
    }

    const postErr = this.state.postError;
    const postErrHtml = postErr ? `
      <div id="postAdError" role="alert" style="background:#FEF2F2;border:1.5px solid #DC2626;color:#991B1B;border-radius:10px;padding:12px 14px;margin:16px 0 8px;font-size:13px;line-height:1.45;word-break:break-word;">
        <div style="font-weight:800;margin-bottom:4px;">${this.escapeHtml(postErr.title || "⛔ Échec de l'enregistrement dans Supabase")}</div>
        ${postErr.detail ? `<div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;background:#FEE2E2;border-radius:6px;padding:8px 10px;margin:6px 0;white-space:pre-wrap;color:#7F1D1D;">${this.escapeHtml(postErr.detail)}</div>` : ''}
        ${postErr.tip ? `<div style="font-size:12.5px;color:#7F1D1D;margin-top:4px;">${this.escapeHtml(postErr.tip)}</div>` : ''}
      </div>
    ` : `<div id="postAdError" role="alert" style="display:none;background:#FEF2F2;border:1.5px solid #DC2626;color:#991B1B;border-radius:10px;padding:12px 14px;margin:16px 0 8px;font-size:13px;line-height:1.45;word-break:break-word;"></div>`;

    document.getElementById('app').innerHTML = `
      <div class="form-shell">
        <div class="steps-bar">${Array.from({length:totalSteps}).map((_,i)=>`<div class="${i<d.step?'done':''}"></div>`).join('')}</div>
        ${stepHtml}
        ${postErrHtml}
        <div class="form-actions">
          ${d.step>1 ? `<button class="btn-secondary" onclick="App.postStep(-1)">← Précédent</button>` : `<span></span>`}
          ${d.step<totalSteps ? `<button class="btn-primary" onclick="App.postStep(1)">Suivant →</button>` : `<button class="btn-primary" id="btnPublishAd" ${this.state.adPublishing?'disabled':''} onclick="App.submitAd()">${this.state.adPublishing?'⏳ Publication...':"Publier l'annonce ✅"}</button>`}
        </div>
      </div>
    `;
    if(d.step===4){
      const zone = document.getElementById('dropZone');
      zone.addEventListener('dragover', e=>{ e.preventDefault(); zone.classList.add('dragover'); });
      zone.addEventListener('dragleave', ()=> zone.classList.remove('dragover'));
      zone.addEventListener('drop', e=>{ e.preventDefault(); zone.classList.remove('dragover'); this.handleFiles(e.dataTransfer.files); });
    }
  },
  MODE_COULEUR_OPTIONS: ['Noir', 'Blanc', 'Or', 'Argent', 'Marron', 'Bleu', 'Rouge', 'Autre'],
  MODE_MATIERE_OPTIONS: ['Cuir', 'Acier inoxydable', 'Or', 'Argent', 'Tissu', 'Plastique', 'Autre'],
  MODE_GENRE_OPTIONS: ['Homme', 'Femme', 'Mixte', 'Enfant'],
  isModeOrAccessoiresCategory(categoryId, subcategoryId){
    const c = String(categoryId || '').toLowerCase();
    const s = String(subcategoryId || '').toLowerCase();
    if(c === 'mode' || c === 'accessoires' || s === 'accessoires-mode' || s.includes('accessoire')) return true;
    const cat = this.catById(categoryId);
    const sub = this.subById(categoryId, subcategoryId);
    const catName = String(cat && cat.name || '').toLowerCase();
    const subName = String(sub && sub.name || '').toLowerCase();
    return catName.includes('mode') || catName.includes('accessoire') || subName.includes('accessoire');
  },
  setDraftModeField(key, val){
    const d = this.state.postDraft;
    if(!d) return;
    if(!d.attrs) d.attrs = {};
    const v = String(val || '');
    d[key] = v;
    d.attrs[key] = v;
  },
  renderDynamicFieldsHtml(d){
    const sub = this.subById(d.category, d.subcategory);
    if(!sub) return '';
    const isModeAcc = d.category === 'mode' || this.isModeOrAccessoiresCategory(d.category, d.subcategory);
    const attrs = d.attrs || {};
    let modeFieldsHtml = '';
    if(isModeAcc && d.category === 'mode'){
      const couleurVal = d.couleur ?? attrs.couleur ?? '';
      const matiereVal = d.matiere ?? attrs.matiere ?? '';
      const marqueVal = d.marque ?? attrs.marque ?? '';
      const genreVal = d.genre ?? attrs.genre ?? '';
      const matiereHighlight = ['montres-bijoux','sacs-bagagerie','accessoires-mode'].includes(sub.id);
      modeFieldsHtml = `
        <h4 class="post-section-title">Caractéristiques — Mode & Accessoires</h4>
        <div class="two-col">
          <div class="form-row">
            <label for="fldCouleur">Couleur (optionnel)</label>
            <select id="fldCouleur" onchange="App.setDraftModeField('couleur', this.value)">
              <option value="">Choisir...</option>
              ${this.MODE_COULEUR_OPTIONS.map(o=>`<option value="${this.escapeHtml(o)}" ${couleurVal===o?'selected':''}>${this.escapeHtml(o)}</option>`).join('')}
            </select>
          </div>
          <div class="form-row">
            <label for="fldMatiere">Matière${matiereHighlight ? ' (recommandé)' : ' (optionnel)'}</label>
            <select id="fldMatiere" onchange="App.setDraftModeField('matiere', this.value)">
              <option value="">Choisir...</option>
              ${this.MODE_MATIERE_OPTIONS.map(o=>`<option value="${this.escapeHtml(o)}" ${matiereVal===o?'selected':''}>${this.escapeHtml(o)}</option>`).join('')}
            </select>
          </div>
          <div class="form-row">
            <label for="fldMarque">Marque (optionnel)</label>
            <input type="text" id="fldMarque" value="${this.escapeHtml(String(marqueVal))}" placeholder="Ex : Zara, Casio, Gucci..." oninput="App.setDraftModeField('marque', this.value)">
          </div>
          <div class="form-row">
            <label for="fldGenre">Genre (optionnel)</label>
            <select id="fldGenre" onchange="App.setDraftModeField('genre', this.value)">
              <option value="">Choisir...</option>
              ${this.MODE_GENRE_OPTIONS.map(o=>`<option value="${this.escapeHtml(o)}" ${genreVal===o?'selected':''}>${this.escapeHtml(o)}</option>`).join('')}
            </select>
          </div>
        </div>
      `;
    }
    const standardFields = sub.fields.filter(f=>f.type!=='checkboxes' && !(d.category === 'mode' && ['couleur','matiere','marque','genre'].includes(f.name)));
    const checkboxFields = sub.fields.filter(f=>f.type==='checkboxes');
    const gridHtml = standardFields.map(f=>{
      const val = d.attrs[f.name] || '';
      const reqMark = f.required ? ' <span style="color:#d63031;">*</span>' : '';
      const reqAttr = f.required ? ' required aria-required="true"' : '';
      const phAttr = f.placeholder ? ` placeholder="${this.escapeHtml(f.placeholder)}"` : '';
      const fldId = `fldAttr_${f.name}`;
      if(f.type==='select'){
        return `<div class="form-row"><label for="${fldId}">${this.escapeHtml(f.label)}${reqMark}</label>
          <select id="${fldId}"${reqAttr} onchange="App.setAttr('${f.name}', this.value)">
            <option value="">Choisir...</option>
            ${f.options.map(o=>`<option value="${this.escapeHtml(o)}" ${val===o?'selected':''}>${this.escapeHtml(o)}</option>`).join('')}
          </select></div>`;
      }
      return `<div class="form-row"><label for="${fldId}">${this.escapeHtml(f.label)}${reqMark}</label>
        <input id="${fldId}" type="${f.type}" value="${this.escapeHtml(String(val))}"${phAttr}${reqAttr} oninput="App.setAttr('${f.name}', this.value)" onchange="App.setAttr('${f.name}', this.value)"></div>`;
    }).join('');
    const checksHtml = checkboxFields.map(f=>{
      const selected = Array.isArray(d.attrs[f.name]) ? d.attrs[f.name] : [];
      return `<div class="form-row" style="margin-top:4px;">
        <label>${this.escapeHtml(f.label)}</label>
        <div class="post-check-grid">
          ${f.options.map(o=>{
            const checked = selected.includes(o);
            const escO = this.escapeHtml(o);
            return `<label class="post-check-item ${checked?'active':''}">
              <input type="checkbox" value="${escO}" ${checked?'checked':''} onchange="App.toggleAttrOption('${f.name}', this.value, this)">
              <span>${escO}</span>
            </label>`;
          }).join('')}
        </div>
      </div>`;
    }).join('');
    const financeNote = this.isFinanceAd(d.category, d.subcategory) ? this.financeWarningHTML(true) : '';
    const subSection = (gridHtml || checksHtml || financeNote)
      ? `<h4 class="post-section-title">Caractéristiques — ${this.escapeHtml(sub.name)}</h4>${financeNote}${gridHtml ? `<div class="two-col">${gridHtml}</div>` : ''}${checksHtml}`
      : '';
    return modeFieldsHtml + subSection;
  },
  preserveGeneralAttrs(oldAttrs){
    const keep = {};
    ['prixNegociable','surDevis','prixSurDevis','echangePossible','etat','etatBien','typeAnnonceur','livraison_disponible','livraisonDisponible','deplacement_visite','deplacementVisite','whatsapp','couleur','matiere','marque','genre'].forEach(k=>{
      if(oldAttrs && oldAttrs[k] !== undefined && oldAttrs[k] !== '') keep[k] = oldAttrs[k];
    });
    return keep;
  },
  NO_ETAT_ECHANGE_CATEGORIES: ['animaux','hotels-restaurants','emploi','services','immobilier','finance-assurance'],
  DEPLACEMENT_VISITE_CATEGORIES: ['services','immobilier','hotels-restaurants','finance-assurance'],
  shouldHideEtatAndEchange(categoryId){
    return this.NO_ETAT_ECHANGE_CATEGORIES.includes(String(categoryId || '').toLowerCase());
  },
  shouldShowDeplacementVisite(categoryId){
    return this.DEPLACEMENT_VISITE_CATEGORIES.includes(String(categoryId || '').toLowerCase());
  },
  pickCategory(id){
    const d=this.state.postDraft;
    d.category=id;
    d.subcategory=null;
    d.attrs=this.preserveGeneralAttrs(d.attrs);
    if(this.shouldHideEtatAndEchange(id)){
      d.etat = '';
      d.livraison_disponible = false;
      delete d.attrs.etat;
      delete d.attrs.etatBien;
      delete d.attrs.echangePossible;
      delete d.attrs.livraison_disponible;
      delete d.attrs.livraisonDisponible;
    }
    if(!this.shouldShowDeplacementVisite(id)){
      d.deplacement_visite = false;
      delete d.attrs.deplacement_visite;
      delete d.attrs.deplacementVisite;
    }
    if(this.isSurDevisDefaultCategory(id) && !d.gratuit){
      d.attrs.surDevis = true;
      d.attrs.prixSurDevis = true;
    } else if(!this.isSurDevisDefaultCategory(id)){
      delete d.attrs.surDevis;
      delete d.attrs.prixSurDevis;
    }
    this.renderPostForm();
  },
  pickSubcategory(id){ const d=this.state.postDraft; d.subcategory=id; d.attrs=this.preserveGeneralAttrs(d.attrs); this.renderPostForm(); },
  setAttr(name,val){ if(!this.state.postDraft.attrs) this.state.postDraft.attrs={}; this.state.postDraft.attrs[name]=val; },
  setDraftEtat(val){
    const d = this.state.postDraft;
    if(!d.attrs) d.attrs = {};
    d.etat = val;
    d.attrs.etat = val;
    d.attrs.etatBien = val;
  },
  setDraftLivraison(checked){
    const d = this.state.postDraft;
    if(!d.attrs) d.attrs = {};
    const flag = Boolean(checked);
    d.livraison_disponible = flag;
    d.attrs.livraison_disponible = flag;
    d.attrs.livraisonDisponible = flag ? 'Oui' : 'Non';
  },
  setDraftDeplacement(checked){
    const d = this.state.postDraft;
    if(!d.attrs) d.attrs = {};
    const flag = Boolean(checked);
    d.deplacement_visite = flag;
    d.attrs.deplacement_visite = flag;
    d.attrs.deplacementVisite = flag ? 'Oui' : 'Non';
  },
  toggleAttrFlag(name, inputEl){
    if(!this.state.postDraft.attrs) this.state.postDraft.attrs={};
    this.state.postDraft.attrs[name] = Boolean(inputEl.checked);
    const lbl = inputEl.closest('.post-pill');
    if(lbl) lbl.classList.toggle('active', Boolean(inputEl.checked));
  },
  toggleAttrOption(name, optionVal, inputEl){
    if(!this.state.postDraft.attrs) this.state.postDraft.attrs={};
    const cur = Array.isArray(this.state.postDraft.attrs[name]) ? [...this.state.postDraft.attrs[name]] : [];
    const idx = cur.indexOf(optionVal);
    if(inputEl.checked && idx === -1) cur.push(optionVal);
    if(!inputEl.checked && idx !== -1) cur.splice(idx, 1);
    this.state.postDraft.attrs[name] = cur;
    const lbl = inputEl.closest('.post-check-item');
    if(lbl) lbl.classList.toggle('active', Boolean(inputEl.checked));
  },
  setAnnonceurType(label){
    if(!this.state.postDraft.attrs) this.state.postDraft.attrs={};
    this.state.postDraft.attrs.typeAnnonceur = label;
    this.state.postDraft.sellerType = label === 'Professionnel / Boutique' ? 'pro' : 'particulier';
  },
  toggleGratuit(checked){
    const d = this.state.postDraft;
    d.gratuit = checked;
    if(checked && d.attrs){
      delete d.attrs.surDevis;
      delete d.attrs.prixSurDevis;
      const sdEl = document.getElementById('fldSurDevis');
      if(sdEl){
        sdEl.checked = false;
        const lbl = sdEl.closest('.post-pill');
        if(lbl) lbl.classList.remove('active');
      }
    }
    const row = document.getElementById('priceRow');
    if(row) row.style.display = checked ? 'none' : 'block';
  },
  toggleSurDevis(inputEl){
    const d = this.state.postDraft;
    if(!d.attrs) d.attrs = {};
    const on = Boolean(inputEl && inputEl.checked);
    if(on){
      d.attrs.surDevis = true;
      d.attrs.prixSurDevis = true;
    } else {
      delete d.attrs.surDevis;
      delete d.attrs.prixSurDevis;
    }
    const pill = inputEl && inputEl.closest('.post-pill');
    if(pill) pill.classList.toggle('active', on);
    const lbl = document.getElementById('fldPriceLabel');
    if(lbl) lbl.textContent = on ? 'Prix (FCFA) (optionnel)' : 'Prix (FCFA)';
    const priceEl = document.getElementById('fldPrice');
    if(priceEl) priceEl.placeholder = on ? 'Optionnel (laisser vide pour « Sur devis »)' : 'Ex : 250000';
  },
  setDraftLocation(level, val){
    const d = this.state.postDraft;
    if(level==='region'){
      d.region = val;
    }
    if(level==='ville'){
      d.ville = val;
      d.region = val ? (this.VILLE_REGION_MAP[val] || '') : '';
      const qEl = document.getElementById('fldQuartier');
      if(qEl) qEl.placeholder = this.getQuartierPlaceholder(val, d.region);
    }
    if(level==='quartier'){ d.quartier = val; }
  },
  async handleFiles(files){
    const d = this.state.postDraft;
    if(!d || !files || !files.length) return;
    const remaining = Math.max(0, 8 - d.photos.length);
    if(remaining === 0){
      this.toast('Limite atteinte : 8 photos maximum par annonce.');
      return;
    }
    const rawList = [...files];
    const imageFiles = rawList.filter(f => f && f.type && f.type.startsWith('image/'));
    if(imageFiles.length < rawList.length){
      this.toast('Seules les images (JPG, PNG, WebP...) sont acceptées.');
    }
    const batch = imageFiles.slice(0, remaining);
    if(!batch.length) return;
    this.state.photoCompressing = true;
    const statusEl = document.getElementById('photoStatus');
    if(statusEl) statusEl.textContent = '⏳ Compression automatique des photos en cours...';
    try{
      const compressedList = await Promise.all(batch.map(file => this.compressImageFile(file, 900, 0.75, 150 * 1024)));
      for(const dataUrl of compressedList){
        if(dataUrl && d.photos.length < 8) d.photos.push(dataUrl);
      }
    } finally {
      this.state.photoCompressing = false;
      this.renderPostForm();
    }
  },
  removePhoto(i){ this.state.postDraft.photos.splice(i,1); this.renderPostForm(); },
  setSellerType(t){
    this.state.postDraft.sellerType = t;
    if(!this.state.postDraft.attrs) this.state.postDraft.attrs = {};
    this.state.postDraft.attrs.typeAnnonceur = t === 'pro' ? 'Professionnel / Boutique' : 'Particulier';
    this.renderPostForm();
  },

  postStep(dir){
    const d = this.state.postDraft;
    if(dir===1){
      if(d.step===1 && (!d.category || !d.subcategory)){ this.toast('Veuillez choisir une catégorie et une sous-catégorie.'); return; }
      if(d.step===2){
        d.title = document.getElementById('fldTitle').value.trim();
        d.description = document.getElementById('fldDesc').value.trim();
        const sdEl = document.getElementById('fldSurDevis');
        if(sdEl){
          if(sdEl.checked){
            d.attrs.surDevis = true;
            d.attrs.prixSurDevis = true;
          } else {
            delete d.attrs.surDevis;
            delete d.attrs.prixSurDevis;
          }
        }
        const isSurDevis = !d.gratuit && Boolean(d.attrs && (d.attrs.surDevis || d.attrs.prixSurDevis));
        const rawPriceInput = document.getElementById('fldPrice') ? document.getElementById('fldPrice').value.trim() : '';
        d.price = d.gratuit ? 0 : (rawPriceInput === '' ? (isSurDevis ? 0 : '') : rawPriceInput);
        const etatEl = document.getElementById('fldEtat');
        const livEl = document.getElementById('fldLivraisonDispo');
        const depEl = document.getElementById('fldDeplacementVisite');
        const couleurEl = document.getElementById('fldCouleur');
        const matiereEl = document.getElementById('fldMatiere');
        const marqueEl = document.getElementById('fldMarque');
        const genreEl = document.getElementById('fldGenre');
        if(etatEl) this.setDraftEtat(etatEl.value);
        if(livEl) this.setDraftLivraison(livEl.checked);
        if(depEl) this.setDraftDeplacement(depEl.checked);
        if(couleurEl) this.setDraftModeField('couleur', couleurEl.value.trim());
        if(matiereEl) this.setDraftModeField('matiere', matiereEl.value.trim());
        if(marqueEl) this.setDraftModeField('marque', marqueEl.value.trim());
        if(genreEl) this.setDraftModeField('genre', genreEl.value.trim());
        if(!d.title || !d.description){ this.toast('Merci de renseigner le titre et la description.'); return; }
        if(d.title.length < 2){ this.toast('Le titre doit contenir au moins 2 caractères.'); return; }
        if(!d.gratuit && !isSurDevis && (d.price === '' || d.price === null || d.price === undefined)){ this.toast('Merci de renseigner un prix ou de cocher "Sur devis" / "Gratuit".'); return; }
        if(!this.shouldHideEtatAndEchange(d.category) && !d.etat){ this.toast("Merci d'indiquer l'état de l'article."); return; }
        const subObj = this.subById(d.category, d.subcategory);
        if(subObj && Array.isArray(subObj.fields)){
          for(const f of subObj.fields){
            if(!f.required) continue;
            const el = document.getElementById(`fldAttr_${f.name}`);
            if(el) this.setAttr(f.name, el.value.trim());
            const v = String((d.attrs && d.attrs[f.name]) || '').trim();
            if(!v){
              this.toast(`Merci de renseigner : ${f.label}.`);
              if(el && typeof el.focus === 'function') el.focus();
              return;
            }
          }
        }
      }
      if(d.step===3){
        const villeEl = document.getElementById('fldVille');
        const quartierEl = document.getElementById('fldQuartier');
        const waEl = document.getElementById('fldWhatsapp');
        if(villeEl){ d.ville = villeEl.value.trim(); d.region = this.VILLE_REGION_MAP[d.ville] || d.region || ''; }
        if(quartierEl) d.quartier = quartierEl.value.trim();
        if(waEl) d.whatsapp = waEl.value.trim();
        if(!d.ville){ this.toast('Veuillez sélectionner une ville ou un département.'); if(villeEl) villeEl.focus(); return; }
        if(!d.quartier){ this.toast('Veuillez renseigner le quartier ou la commune.'); if(quartierEl) quartierEl.focus(); return; }
        if(!d.whatsapp){ this.toast('Veuillez renseigner un numéro WhatsApp obligatoire (+221).'); if(waEl) waEl.focus(); return; }
        const digits = d.whatsapp.replace(/\D+/g, '');
        if(digits.length < 8 || digits.length > 15){
          this.toast('Numéro WhatsApp invalide (ex : +221 77 123 45 67).');
          if(waEl) waEl.focus();
          return;
        }
      }
      if(d.step===4 && this.state.photoCompressing){ this.toast('⏳ Patientez pendant la compression des photos...'); return; }
      if(d.step===4 && d.photos.length===0){ this.toast('Ajoutez au moins une photo pour continuer.'); return; }
    }
    this.clearPostAdError();
    d.step = Math.min(5, Math.max(1, d.step+dir));
    this.renderPostForm();
  },
  formatSupabaseError(res, fallbackMsg){
    if(!res) return fallbackMsg || 'Aucune réponse reçue de Supabase.';
    const d = (res.data && typeof res.data === 'object') ? res.data : {};
    const parts = [];
    if(res.status) parts.push('HTTP ' + res.status);
    if(d.code) parts.push('Code : ' + d.code);
    const msg = d.message || d.error_description || d.error || (typeof res.data === 'string' ? res.data : '');
    if(msg) parts.push('Message : ' + msg);
    if(d.details) parts.push('Détails : ' + d.details);
    if(d.hint) parts.push('Indice : ' + d.hint);
    return parts.length ? parts.join('\n') : (fallbackMsg || 'Erreur inconnue.');
  },
  setPostAdError(title, detail, tip){
    this.state.postError = { title: title || "⛔ Échec de l'enregistrement dans Supabase", detail: detail || '', tip: tip || '' };
    const box = document.getElementById('postAdError');
    if(!box) return;
    box.style.display = 'block';
    box.innerHTML = `
      <div style="font-weight:800;margin-bottom:4px;">${this.escapeHtml(this.state.postError.title)}</div>
      ${this.state.postError.detail ? `<div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;background:#FEE2E2;border-radius:6px;padding:8px 10px;margin:6px 0;white-space:pre-wrap;color:#7F1D1D;">${this.escapeHtml(this.state.postError.detail)}</div>` : ''}
      ${this.state.postError.tip ? `<div style="font-size:12.5px;color:#7F1D1D;margin-top:4px;">${this.escapeHtml(this.state.postError.tip)}</div>` : ''}
    `;
    try{ box.scrollIntoView({ behavior:'smooth', block:'center' }); }catch(e){}
  },
  clearPostAdError(){
    this.state.postError = null;
    const box = document.getElementById('postAdError');
    if(box){
      box.style.display = 'none';
      box.innerHTML = '';
    }
  },
  parseGeminiJson(rawText){
    const txt = String(rawText || '').trim();
    if(!txt) return null;
    const stripped = txt.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
    try{
      const obj = JSON.parse(stripped);
      return (obj && typeof obj === 'object' && !Array.isArray(obj)) ? obj : null;
    }catch(_){
      const start = stripped.indexOf('{');
      const end = stripped.lastIndexOf('}');
      if(start >= 0 && end > start){
        try{
          const obj = JSON.parse(stripped.slice(start, end + 1));
          return (obj && typeof obj === 'object' && !Array.isArray(obj)) ? obj : null;
        }catch(__){}
      }
      return null;
    }
  },
  GEMINI_MODEL_ENDPOINT: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
  async formatGeminiApiError(resp){
    const status = resp ? resp.status : 0;
    let raw = '';
    try{ raw = await resp.text(); }catch(_){}
    let errObj = null;
    if(raw){
      try{ errObj = JSON.parse(raw); }catch(_){}
    }
    const apiErr = (errObj && typeof errObj === 'object') ? (errObj.error || errObj) : null;
    const apiMsg = apiErr && typeof apiErr.message === 'string' ? apiErr.message.trim() : '';
    const apiStatus = apiErr && typeof apiErr.status === 'string' ? apiErr.status.trim() : '';
    const detail = apiMsg || raw.trim();
    if(detail){
      return `HTTP ${status}${apiStatus ? ' (' + apiStatus + ')' : ''} : ${detail}`.slice(0, 500);
    }
    return `HTTP ${status}${resp && resp.statusText ? ' ' + resp.statusText : ''}`.trim();
  },
  async generateAdWithAI(){
    const d = this.state.postDraft;
    if(!d || this.state.aiDrafting) return;
    const titleEl = document.getElementById('fldTitle');
    const descEl = document.getElementById('fldDesc');
    const priceEl = document.getElementById('fldPrice');
    const gratuitEl = document.getElementById('fldGratuit');
    const statusEl = document.getElementById('aiDraftStatus');
    const btn = document.getElementById('btnAiDraft');

    const setStatus = (msg, kind)=>{
      if(!statusEl) return;
      statusEl.className = 'ai-draft-status' + (kind === 'ok' ? ' is-ok' : (kind === 'warn' ? ' is-warn' : ''));
      statusEl.textContent = msg || '';
    };

    const currentTitle = titleEl ? titleEl.value.trim() : String(d.title || '').trim();
    const currentDesc = descEl ? descEl.value.trim() : String(d.description || '').trim();
    const isGratuit = gratuitEl ? Boolean(gratuitEl.checked) : Boolean(d.gratuit);
    const currentPrice = isGratuit ? 0 : (priceEl ? priceEl.value.trim() : String(d.price || '').trim());
    d.title = currentTitle;
    d.description = currentDesc;
    d.gratuit = isGratuit;
    d.price = currentPrice;

    const cat = this.catById(d.category);
    const sub = this.subById(d.category, d.subcategory);
    const attrsEntries = Object.entries(d.attrs || {})
      .map(([k, v]) => {
        if(Array.isArray(v)) return [k, v.filter(Boolean).join(', ')];
        if(typeof v === 'boolean') return [k, v ? 'Oui' : ''];
        return [k, String(v || '').trim()];
      })
      .filter(([, v]) => v !== '');

    if(!currentTitle && !currentDesc && !cat && !sub){
      const msg = "Indiquez d'abord quelques mots-clés dans le titre ou la description (ex : iPhone 13 Pro 256Go Dakar).";
      setStatus(msg, 'warn');
      this.toast(msg);
      if(titleEl) titleEl.focus();
      return;
    }

    const apiKey = this.getGeminiApiKey();
    if(!apiKey){
      const msg = "L'aide à la rédaction IA n'est pas encore activée sur cet hébergement (clé VITE_GEMINI_API_KEY manquante). Vous pouvez rédiger votre annonce normalement.";
      setStatus(msg, 'warn');
      this.toast("✨ Clé API Gemini non configurée — rédaction manuelle disponible.");
      return;
    }

    this.state.aiDrafting = true;
    if(btn){
      btn.disabled = true;
      btn.textContent = '⏳ Rédaction en cours...';
    }
    setStatus("Génération d'un titre accrocheur et d'une description adaptée au marché sénégalais...", '');

    const locParts = [d.quartier, d.ville, d.region].filter(Boolean);
    const priceLabel = isGratuit
      ? 'Gratuit / à donner'
      : (currentPrice && Number(currentPrice) > 0 ? `${Number(currentPrice).toLocaleString('fr-FR')} FCFA` : 'Non précisé');
    const contextLines = [
      cat ? `Catégorie : ${cat.name}` : '',
      sub ? `Sous-catégorie : ${sub.name}` : '',
      `Prix : ${priceLabel}`,
      locParts.length ? `Localisation : ${locParts.join(', ')}` : '',
      attrsEntries.length ? `Caractéristiques fournies : ${attrsEntries.map(([k, v]) => `${k} = ${v}`).join(' ; ')}` : '',
      currentTitle ? `Mots-clés / titre saisi : ${currentTitle}` : '',
      currentDesc ? `Notes / brouillon description : ${currentDesc}` : ''
    ].filter(Boolean).join('\n');

    const prompt = [
      "Tu es un rédacteur expert pour Airbubess Sénégal, plateforme de petites annonces en ligne au Sénégal.",
      "À partir des informations fournies par le vendeur ci-dessous, rédige :",
      "1) Un titre clair, accrocheur, crédible et précis en français (maximum 80 caractères, sans majuscules abusives ni spam d'emojis).",
      "2) Une description structurée, fluide et adaptée au marché sénégalais en français (avec sauts de ligne et puces • courtes), mentionnant le prix en FCFA (ou Gratuit) si fourni, la localisation si fournie, et les caractéristiques fournies.",
      "Règles strictes :",
      "- N'invente JAMAIS de numéro de téléphone, d'adresse email, de prix absent, de marque/modèle absent ni de fausse promesse.",
      "- Si une information manque, ne l'invente pas : reste sobre et propose simplement de contacter le vendeur via la messagerie Airbubess pour plus de détails ou organiser une visite/remise en main propre.",
      "- Réponds UNIQUEMENT en JSON valide strict : {\"title\":\"...\",\"description\":\"...\"}.",
      "",
      "Informations du vendeur :",
      contextLines
    ].join('\n');

    const controller = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(()=>controller.abort(), 15000) : null;
    try{
      const resp = await fetch(
        this.GEMINI_MODEL_ENDPOINT,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': apiKey.trim()
          },
          signal: controller ? controller.signal : undefined,
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.6,
              maxOutputTokens: 700,
              responseMimeType: 'application/json'
            }
          })
        }
      );
      if(!resp.ok){
        const exactErr = await this.formatGeminiApiError(resp);
        const msg = `Erreur API Gemini (${exactErr})`;
        setStatus(msg, 'warn');
        this.toast(msg);
        return;
      }
      const data = await resp.json().catch(()=>({}));
      const rawText = (data?.candidates?.[0]?.content?.parts || [])
        .map(p => (typeof p?.text === 'string' ? p.text : ''))
        .join('\n')
        .trim();
      const parsed = this.parseGeminiJson(rawText);
      const genTitle = (parsed && typeof parsed.title === 'string') ? parsed.title.trim().slice(0, 160) : '';
      const genDesc = (parsed && typeof parsed.description === 'string') ? parsed.description.trim().slice(0, 4500) : '';
      if(!genTitle || !genDesc){
        const msg = 'Erreur API Gemini : réponse JSON incomplète ou invalide.';
        setStatus(msg, 'warn');
        this.toast(msg);
        return;
      }
      d.title = genTitle;
      d.description = genDesc;
      const liveTitleEl = document.getElementById('fldTitle');
      const liveDescEl = document.getElementById('fldDesc');
      if(liveTitleEl) liveTitleEl.value = genTitle;
      if(liveDescEl) liveDescEl.value = genDesc;
      setStatus("✨ Titre et description générés avec succès — relisez et ajustez si nécessaire avant de continuer.", 'ok');
      this.toast("✨ Titre et description générés avec l'IA !");
    }catch(err){
      const errDetail = (err && err.name === 'AbortError')
        ? 'délai d’attente dépassé (timeout)'
        : ((err && err.message) ? err.message : 'erreur réseau');
      const msg = `Erreur API Gemini : ${errDetail}`;
      setStatus(msg, 'warn');
      this.toast(msg);
    } finally {
      if(timeoutId) clearTimeout(timeoutId);
      this.state.aiDrafting = false;
      const liveBtn = document.getElementById('btnAiDraft');
      if(liveBtn){
        liveBtn.disabled = false;
        liveBtn.textContent = "✨ Rédiger avec l'IA";
      }
    }
  },
  AD_PUBLISH_TIMES_KEY: 'airbubess_ad_publish_times_v1',
  AD_RATE_LIMIT_MAX: 3,
  AD_RATE_LIMIT_WINDOW_MS: 15 * 60 * 1000,
  getRecentPublishTimestamps(){
    try{
      const raw = localStorage.getItem(this.AD_PUBLISH_TIMES_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      if(!Array.isArray(arr)) return [];
      const cutoff = Date.now() - this.AD_RATE_LIMIT_WINDOW_MS;
      return arr.map(Number).filter(ts => Number.isFinite(ts) && ts >= cutoff);
    }catch(_){ return []; }
  },
  recordAdPublishTimestamp(){
    try{
      const recent = this.getRecentPublishTimestamps();
      recent.push(Date.now());
      localStorage.setItem(this.AD_PUBLISH_TIMES_KEY, JSON.stringify(recent));
    }catch(_){}
  },
  normalizeCheckText(txt){
    return String(txt || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  },
  checkForbiddenAdContent(title, description){
    const normalized = this.normalizeCheckText(`${title || ''} ${description || ''}`);
    const rules = [
      { label: 'prêt sans justificatif', re: /prets?\s+sans\s+justificatifs?/ },
      { label: 'faux billets', re: /faux\s+billets?/ },
      { label: 'contenu adulte', re: /contenu\s+adulte/ },
      { label: 'escort / contenu adulte', re: /\b(escort|pornograph|xxx)\b/ },
      { label: 'arme', re: /\barmes?\b/ },
      { label: 'drogue', re: /\bdrogues?\b/ }
    ];
    for(const r of rules){
      if(r.re.test(normalized)) return r.label;
    }
    return null;
  },
  normalizePhoneDigits(raw){
    return String(raw || '').replace(/\D+/g, '').replace(/^00/, '');
  },
  async checkDuplicateAdInSupabase(title, whatsapp){
    const cleanTitle = String(title || '').trim();
    const waDigits = this.normalizePhoneDigits(whatsapp);
    if(!cleanTitle || !waDigits || !this.isDirectSupabaseReady()) return null;
    try{
      const safeLike = encodeURIComponent(cleanTitle.replace(/[%_*]/g, ''));
      const res = await this.sbRestFetch(`/ads?select=id,title,status,whatsapp,attrs&title=ilike.${safeLike}&status=in.(Validee,En_attente)&limit=10`, { method:'GET' }, Boolean(this.state.userToken));
      if(!res.ok || !Array.isArray(res.data)){
        const fallback = await this.sbRestFetch(`/ads?select=id,title,status,attrs&title=ilike.${safeLike}&status=in.(Validee,En_attente)&limit=10`, { method:'GET' }, Boolean(this.state.userToken));
        if(!fallback.ok || !Array.isArray(fallback.data)) return null;
        return fallback.data.find(row => {
          const sameTitle = this.normalizeCheckText(row.title) === this.normalizeCheckText(cleanTitle);
          const rowWa = this.normalizePhoneDigits((row.attrs && row.attrs.whatsapp) || '');
          return sameTitle && rowWa && rowWa === waDigits;
        }) || null;
      }
      return res.data.find(row => {
        const sameTitle = this.normalizeCheckText(row.title) === this.normalizeCheckText(cleanTitle);
        const rowWa = this.normalizePhoneDigits(row.whatsapp || (row.attrs && row.attrs.whatsapp) || '');
        return sameTitle && rowWa && rowWa === waDigits;
      }) || null;
    }catch(_){
      return null;
    }
  },
  async moderateAdWithAI(payload){
    const apiKey = this.getGeminiApiKey();
    if(!apiKey){
      return { status: 'En_attente', reason: 'no_api_key' };
    }
    const controller = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(()=>controller.abort(), 8000) : null;
    try{
      const cat = this.catById(payload.category);
      const sub = this.subById(payload.category, payload.subcategory);
      const adSummary = [
        `Catégorie : ${cat ? cat.name : payload.category}${sub ? ' > ' + sub.name : (payload.subcategory ? ' > ' + payload.subcategory : '')}`,
        `Prix : ${payload.gratuit ? 'Gratuit' : ((payload.attrs && payload.attrs.surDevis && !Number(payload.price || 0)) ? 'Sur devis' : `${Number(payload.price || 0).toLocaleString('fr-FR')} FCFA`)}`,
        `Localisation : ${[payload.quartier, payload.ville, payload.region].filter(Boolean).join(', ')}`,
        `Titre : ${String(payload.title || '').slice(0, 160)}`,
        `Description : ${String(payload.description || '').slice(0, 2000)}`,
        payload.attrs && Object.keys(payload.attrs).length ? `Caractéristiques : ${JSON.stringify(payload.attrs).slice(0, 600)}` : ''
      ].filter(Boolean).join('\n');

      const moderationPrompt = [
        "Tu es le modérateur automatique d'Airbubess Sénégal (plateforme de petites annonces légales au Sénégal).",
        "Analyse l'annonce suivante et décide si elle est légitime, claire et conforme pour une publication immédiate.",
        "Refuse (approved: false) uniquement en cas de :",
        "- Produit ou service illégal ou dangereux (armes, drogues, faux papiers, prostitution, escroquerie financière, piratage, etc.).",
        "- Arnaque manifeste (demande d'acompte/paiement Wave ou Orange Money avant visite, promesse irréaliste, faux gain facile, phishing).",
        "- Insulte, propos haineux, harcèlement ou contenu explicite/choquant.",
        "- Spam manifeste, texte incohérent/charabia ou publicité trompeuse répétée.",
        "Sinon, si l'annonce ressemble à une vraie petite annonce normale et respectueuse, approuve-la (approved: true).",
        "En cas de doute sérieux, réponds approved: false pour vérification humaine.",
        "Réponds UNIQUEMENT en JSON valide strict : {\"approved\": true, \"reason\": \"...\"} ou {\"approved\": false, \"reason\": \"...\"}.",
        "",
        "Annonce à analyser :",
        adSummary
      ].join('\n');

      const resp = await fetch(
        this.GEMINI_MODEL_ENDPOINT,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': apiKey.trim()
          },
          signal: controller ? controller.signal : undefined,
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: moderationPrompt }] }],
            generationConfig: {
              temperature: 0,
              maxOutputTokens: 200,
              responseMimeType: 'application/json'
            }
          })
        }
      );
      if(!resp.ok){
        const exactErr = await this.formatGeminiApiError(resp);
        return { status: 'En_attente', reason: `http_${resp.status}`, apiError: exactErr };
      }
      const data = await resp.json().catch(()=>({}));
      const rawText = (data?.candidates?.[0]?.content?.parts || [])
        .map(p => (typeof p?.text === 'string' ? p.text : ''))
        .join('\n')
        .trim();
      const parsed = this.parseGeminiJson(rawText);
      if(parsed && parsed.approved === true){
        return { status: 'Validee', reason: String(parsed.reason || 'ok').slice(0, 180) };
      }
      return { status: 'En_attente', reason: String((parsed && parsed.reason) || 'manual_review').slice(0, 180) };
    }catch(err){
      const errDetail = (err && err.name === 'AbortError')
        ? 'délai d’attente dépassé (timeout)'
        : ((err && err.message) ? err.message : 'erreur réseau');
      return { status: 'En_attente', reason: 'network_or_timeout', apiError: errDetail };
    } finally {
      if(timeoutId) clearTimeout(timeoutId);
    }
  },
  submitAd(){
    const d = this.state.postDraft;
    if(!d || this.state.adPublishing) return;
    if(d.sellerType==='pro'){ d.shopName = (document.getElementById('fldShopName')||{}).value || d.shopName; }
    const publish = async ()=>{
      if(this.state.adPublishing) return;
      this.clearPostAdError();
      const user = this.state.currentUser;
      const setPublishing = (busy, label)=>{
        this.state.adPublishing = busy;
        const btn = document.getElementById('btnPublishAd');
        if(btn){
          btn.disabled = busy;
          btn.textContent = label || (busy ? '⏳ Enregistrement dans Supabase...' : "Publier l'annonce ✅");
        }
      };
      if(this.isDirectSupabaseReady()){
        if(!this.state.userToken || !user || !user.id){
          const msg = '🔐 Connectez-vous pour enregistrer votre annonce dans Supabase.';
          this.setPostAdError(msg, 'Aucun jeton de session Supabase actif (userToken vide).', 'Reconnectez-vous via le formulaire de connexion.');
          this.toast(msg);
          this.openLoginModal(publish);
          return;
        }
      }
      setPublishing(true, '⏳ Enregistrement dans Supabase...');
      try{
        if(d.sellerType==='pro' && user.type!=='pro'){
          user.type='pro';
          user.shopDesc = user.shopDesc || `Boutique Pro sur Airbubess.`;
          if(d.shopName) user.name = d.shopName;
          if(this.isDirectSupabaseReady() && this.state.userToken){
            await this.sbRestFetch('/profiles?id=eq.' + encodeURIComponent(user.id), {
              method:'PATCH',
              body: JSON.stringify({ type:'pro', name: user.name.slice(0, 120), shop_desc: user.shopDesc.slice(0, 1000) })
            }).catch(()=>{});
          } else if(this.state.supabaseEnabled && this.state.userToken){
            fetch('/api/auth/profile', { method:'PATCH', headers: this.authHeaders(false), body: JSON.stringify({ type:'pro', name: user.name, shopDesc: user.shopDesc }) }).catch(()=>{});
          }
        }
        const rawPhotos = Array.isArray(d.photos) && d.photos.length ? d.photos : [ph('Airbubess','200')];
        const safePhotos = [];
        for(const p of rawPhotos){
          if(typeof p === 'string' && p.startsWith('data:image/') && p.length > 205000){
            safePhotos.push(await this.compressDataUrl(p, 900, 0.75, 150 * 1024));
          } else {
            safePhotos.push(p);
          }
        }
        const cleanTitle = String(d.title || '').trim().slice(0, 160);
        const rawAttrs = (d.attrs && typeof d.attrs === 'object' && !Array.isArray(d.attrs)) ? d.attrs : {};
        const isSurDevis = !d.gratuit && Boolean(rawAttrs.surDevis || rawAttrs.prixSurDevis);
        const rawPrice = (d.gratuit || (isSurDevis && (d.price === '' || d.price === null || d.price === undefined))) ? 0 : Number(d.price);
        const cleanPrice = Number.isFinite(rawPrice) ? Math.max(0, Math.round(rawPrice)) : 0;
        const cleanAttrs = {};
        Object.entries(rawAttrs).forEach(([k, v])=>{
          if(Array.isArray(v)){
            const items = v.map(x=>String(x||'').trim()).filter(Boolean);
            if(items.length) cleanAttrs[k] = items;
          } else if(typeof v === 'boolean'){
            if(v) cleanAttrs[k] = true;
          } else if(v !== null && v !== undefined && String(v).trim() !== ''){
            cleanAttrs[k] = String(v).trim();
          }
        });
        const hideEtatEchange = this.shouldHideEtatAndEchange(d.category);
        const showDeplacement = this.shouldShowDeplacementVisite(d.category);
        const cleanEtat = hideEtatEchange ? null : (String(d.etat || rawAttrs.etat || rawAttrs.etatBien || '').trim() || null);
        const cleanLivraison = hideEtatEchange ? false : Boolean(d.livraison_disponible || rawAttrs.livraison_disponible || rawAttrs.livraisonDisponible === 'Oui');
        const cleanDeplacement = showDeplacement ? Boolean(d.deplacement_visite || rawAttrs.deplacement_visite || rawAttrs.deplacementVisite === 'Oui') : false;
        const cleanWhatsapp = String(d.whatsapp || rawAttrs.whatsapp || '').trim();
        const isModeAcc = this.isModeOrAccessoiresCategory(d.category, d.subcategory);
        const cleanCouleur = isModeAcc ? String(d.couleur || rawAttrs.couleur || '').trim() : String(rawAttrs.couleur || '').trim();
        const cleanMatiere = isModeAcc ? String(d.matiere || rawAttrs.matiere || '').trim() : String(rawAttrs.matiere || '').trim();
        const cleanMarque = isModeAcc ? String(d.marque || rawAttrs.marque || '').trim() : String(rawAttrs.marque || '').trim();
        const cleanGenre = isModeAcc ? String(d.genre || rawAttrs.genre || '').trim() : String(rawAttrs.genre || '').trim();
        const cleanVille = String(d.ville || '').trim();
        const cleanQuartier = String(d.quartier || '').trim();
        const cleanRegion = String(d.region || this.VILLE_REGION_MAP[cleanVille] || '').trim();

        if(hideEtatEchange){
          delete cleanAttrs.etat;
          delete cleanAttrs.etatBien;
          delete cleanAttrs.echangePossible;
          delete cleanAttrs.livraison_disponible;
          delete cleanAttrs.livraisonDisponible;
        } else {
          cleanAttrs.etat = cleanEtat || '';
          cleanAttrs.etatBien = cleanEtat || '';
          cleanAttrs.livraison_disponible = cleanLivraison;
          cleanAttrs.livraisonDisponible = cleanLivraison ? 'Oui' : 'Non';
        }
        if(showDeplacement && cleanDeplacement){
          cleanAttrs.deplacement_visite = true;
          cleanAttrs.deplacementVisite = 'Oui';
        } else {
          delete cleanAttrs.deplacement_visite;
          delete cleanAttrs.deplacementVisite;
        }
        if(isSurDevis){
          cleanAttrs.surDevis = true;
          cleanAttrs.prixSurDevis = true;
        } else {
          delete cleanAttrs.surDevis;
          delete cleanAttrs.prixSurDevis;
        }
        if(cleanWhatsapp) cleanAttrs.whatsapp = cleanWhatsapp;
        else delete cleanAttrs.whatsapp;
        if(cleanCouleur) cleanAttrs.couleur = cleanCouleur;
        if(cleanMatiere) cleanAttrs.matiere = cleanMatiere;
        if(cleanMarque) cleanAttrs.marque = cleanMarque;
        if(cleanGenre) cleanAttrs.genre = cleanGenre;
        if(!cleanAttrs.typeAnnonceur){
          cleanAttrs.typeAnnonceur = d.sellerType === 'pro' ? 'Professionnel / Boutique' : 'Particulier';
        }

        const payload = {
          title: cleanTitle,
          description: String(d.description || '').trim().slice(0, 5000),
          price: cleanPrice,
          gratuit: Boolean(d.gratuit),
          category: String(d.category || '').trim(),
          subcategory: String(d.subcategory || '').trim(),
          region: cleanRegion,
          ville: cleanVille,
          quartier: cleanQuartier,
          etat: cleanEtat,
          livraison_disponible: cleanLivraison,
          whatsapp: cleanWhatsapp,
          couleur: cleanCouleur || null,
          matiere: cleanMatiere || null,
          marque: cleanMarque || null,
          genre: cleanGenre || null,
          photos: safePhotos,
          attrs: cleanAttrs
        };
        if(this.isDirectSupabaseReady()){
          if(cleanTitle.length < 2){
            this.setPostAdError('⛔ Titre invalide', 'Le titre doit contenir entre 2 et 160 caractères.', 'Revenez à l’étape 2 pour compléter le titre.');
            this.toast('Le titre doit contenir au moins 2 caractères.');
            return;
          }
          try{
            // Vérifie/crée le profil vendeur avant d'insérer (clé étrangère ads.seller_id -> profiles.id)
            const profileRow = await this.sbFetchOwnProfile(user.id, { email: user.email, name: user.name, phone: user.phone, type: user.type });
            if(!profileRow){
              const detail = this.formatSupabaseError(this._lastProfileError, 'Impossible de lire ou créer la ligne dans public.profiles.');
              this.setPostAdError(
                '⛔ Échec sur la table Supabase "profiles" (profil vendeur)',
                detail,
                'Exécutez le script SQL complet (ALTER TABLE + politiques RLS pour profiles et ads) dans Supabase SQL Editor, puis réessayez.'
              );
              this.toast('⛔ Profil vendeur introuvable dans Supabase.');
              return;
            }
            // 1. Protection anti-spam : max 3 annonces en moins de 15 minutes (localStorage)
            const recentPubs = this.getRecentPublishTimestamps();
            if(recentPubs.length >= this.AD_RATE_LIMIT_MAX){
              const msgRate = 'Par sécurité, veuillez patienter quelques minutes avant de publier une nouvelle annonce.';
              this.setPostAdError('⏳ Publication temporairement limitée', msgRate, 'Limite atteinte : maximum 3 annonces toutes les 15 minutes.');
              this.toast(msgRate);
              return;
            }

            // 2. Filtre de mots interdits (titre + description)
            const bannedMatch = this.checkForbiddenAdContent(payload.title, payload.description);
            if(bannedMatch){
              const msgBan = `Votre annonce contient un terme interdit ou frauduleux (« ${bannedMatch} ») et ne peut pas être publiée.`;
              this.setPostAdError('⛔ Contenu interdit détecté', msgBan, 'Modifiez le titre ou la description pour respecter les règles de la plateforme.');
              this.toast('⛔ Annonce bloquée : contenu interdit détecté.');
              return;
            }

            // 3. Anti-doublon rapide : même titre exact + même numéro WhatsApp sur une annonce active
            setPublishing(true, '⏳ Vérification anti-doublon...');
            const dupAd = await this.checkDuplicateAdInSupabase(payload.title, payload.whatsapp);
            if(dupAd){
              const msgDup = 'Une annonce active avec exactement le même titre et le même numéro WhatsApp existe déjà.';
              this.setPostAdError('⛔ Annonce en double détectée', msgDup, 'Modifiez le titre ou supprimez votre annonce précédente avant de republier.');
              this.toast('⛔ Annonce en double détectée.');
              return;
            }

            // Publication immédiate : status 'Validee' par défaut après passage des contrôles anti-spam
            const targetStatus = 'Validee';

            const newAdId = this.sbGenId('ad');
            const hasInlineImages = Array.isArray(payload.photos) && payload.photos.some(p => typeof p === 'string' && p.startsWith('data:image/') && !p.startsWith('data:image/svg+xml'));
            let finalPhotos = payload.photos;
            if(hasInlineImages){
              setPublishing(true, '⏳ Envoi des photos...');
              const uploaded = await Promise.all(
                payload.photos.map((p, idx) => this.uploadAdPhotoToStorage(p, newAdId, idx))
              );
              finalPhotos = uploaded.map((u, idx) => (u && u.url) ? u.url : payload.photos[idx]);
              payload.photos = finalPhotos;
            }
            setPublishing(true, '⏳ Enregistrement dans Supabase...');

            // Colonnes de base public.ads + attrs JSONB (contenant etat, livraison_disponible, whatsapp, couleur, matiere, marque, genre)
            const baseAdRow = {
              id: newAdId,
              title: payload.title,
              description: payload.description,
              price: payload.price,
              gratuit: payload.gratuit,
              category: payload.category,
              subcategory: payload.subcategory,
              region: payload.region,
              ville: payload.ville,
              quartier: payload.quartier,
              photos: finalPhotos,
              seller_id: user.id,
              status: targetStatus,
              badges: user.type === 'pro' ? ['pro'] : [],
              views: 0,
              attrs: payload.attrs
            };
            // Essaie d'enregistrer aussi details JSONB + colonnes dédiées (etat, livraison_disponible, whatsapp, couleur, matiere, marque, genre)
            const adRow = {
              ...baseAdRow,
              details: payload.attrs,
              etat: payload.etat,
              livraison_disponible: payload.livraison_disponible,
              whatsapp: payload.whatsapp,
              couleur: payload.couleur,
              matiere: payload.matiere,
              marque: payload.marque,
              genre: payload.genre
            };
            const tryInsert = async (rowObj) => this.sbRestFetch('/ads', {
              method:'POST',
              headers:{ 'Prefer':'return=representation' },
              body: JSON.stringify(rowObj)
            });
            let res = await tryInsert(adRow);

            // Repli schéma compact : si certaines colonnes top-level n'existent pas encore dans public.ads,
            // on réessaie immédiatement via baseAdRow (toutes les valeurs restent enregistrées dans attrs JSONB).
            if(!res.ok){
              const errObj0 = (res.data && typeof res.data === 'object') ? res.data : {};
              const errMsg0 = String(errObj0.message || errObj0.details || errObj0.hint || '').toLowerCase();
              const errCode0 = String(errObj0.code || '');
              const isMissingCol = errCode0 === 'PGRST204'
                || errMsg0.includes('could not find')
                || (errMsg0.includes('column') && /details|etat|livraison_disponible|whatsapp|couleur|matiere|marque|genre/.test(errMsg0));
              if(isMissingCol){
                res = await tryInsert(baseAdRow);
                if(!res.ok && baseAdRow.status === 'Validee'){
                  const rlsObj = (res.data && typeof res.data === 'object') ? res.data : {};
                  const rlsMsg = String(rlsObj.message || rlsObj.details || rlsObj.hint || '').toLowerCase();
                  if(res.status === 403 || String(rlsObj.code || '') === '42501' || rlsMsg.includes('row-level security')){
                    baseAdRow.status = 'En_attente';
                    res = await tryInsert(baseAdRow);
                  }
                }
              } else if(adRow.status === 'Validee'){
                if(res.status === 403 || errCode0 === '42501' || errMsg0.includes('row-level security')){
                  adRow.status = 'En_attente';
                  res = await tryInsert(adRow);
                }
              }
            }

            if(res.ok && Array.isArray(res.data) && res.data[0]){
              this.clearPostAdError();
              this.recordAdPublishTimestamp();
              const savedAd = this.sbMapAd(res.data[0]);
              this.state.ads.unshift(savedAd);
              this.state.postDraft = null;
              if(savedAd.status === 'Validee'){
                this.checkSearchAlerts(true);
                this.toast('🎉 Annonce publiée immédiatement en ligne !');
              } else {
                this.toast('🎉 Votre annonce a été enregistrée dans Supabase et est en attente de modération.');
              }
              this.go('account','annonces');
              return;
            }
            const errObj = (res.data && typeof res.data === 'object') ? res.data : {};
            const msg = String(errObj.message || errObj.details || errObj.hint || '');
            const msgLow = msg.toLowerCase();
            const code = String(errObj.code || '');
            const exactDetail = this.formatSupabaseError(res, "Réponse vide ou invalide lors de l'insertion dans public.ads.");
            let tip = "Vérifiez le script SQL Supabase (colonnes de la table ads et politiques RLS) puis réessayez.";

            if(res.status === 401 || msgLow.includes('jwt expired')){
              this.state.userToken = null;
              this.state.currentUser = null;
              const lbl = document.getElementById('accountLabel');
              if(lbl) lbl.textContent = 'Se connecter';
              tip = 'Votre session utilisateur a expiré. Reconnectez-vous puis republiez l’annonce.';
              this.setPostAdError('⛔ Session Supabase expirée', exactDetail, tip);
              this.toast('⚠️ Session expirée — reconnectez-vous pour publier votre annonce.');
              this.openLoginModal(publish);
            } else if(res.status === 413){
              tip = 'La requête dépasse la taille maximale autorisée. Réduisez le nombre de photos puis réessayez.';
              this.setPostAdError('⛔ Photos trop volumineuses (HTTP 413)', exactDetail, tip);
              this.toast('⚠️ Photos trop volumineuses — réduisez le nombre de photos.');
            } else if(code === '42703' || code === 'PGRST204' || msgLow.includes('column') && msgLow.includes('does not exist') || msgLow.includes('could not find the')){
              tip = 'Une ou plusieurs colonnes manquent dans la table "ads" de Supabase. Exécutez le script SQL (ALTER TABLE public.ads ADD COLUMN IF NOT EXISTS ...) dans Supabase SQL Editor.';
              this.setPostAdError('⛔ Colonne manquante dans la table "ads"', exactDetail, tip);
              this.toast('⛔ Colonne manquante dans la table "ads" de Supabase.');
            } else if(code === '42501' || msgLow.includes('row-level security') || msgLow.includes('permission denied')){
              tip = "Insertion bloquée par les politiques RLS ou les droits GRANT sur la table \"ads\". Exécutez le script SQL complet (politiques RLS + GRANT) dans Supabase SQL Editor et vérifiez que votre compte n'est pas bloqué.";
              this.setPostAdError('⛔ Permission refusée par Supabase (RLS)', exactDetail, tip);
              this.toast('⛔ Publication refusée par les politiques RLS Supabase.');
            } else if(code === '42P01' || code === 'PGRST205' || (msgLow.includes('relation') && msgLow.includes('ads'))){
              tip = 'La table "ads" n’existe pas encore (ou le cache PostgREST n’est pas rechargé). Exécutez le script SQL complet dans Supabase SQL Editor.';
              this.setPostAdError('⛔ Table "ads" introuvable dans Supabase', exactDetail, tip);
              this.toast('⛔ La table "ads" est introuvable dans Supabase.');
            } else if(code === '23503'){
              tip = 'La clé étrangère seller_id ne trouve pas votre profil dans "profiles". Exécutez le script SQL complet et reconnectez-vous.';
              this.setPostAdError('⛔ Profil vendeur introuvable (clé étrangère seller_id)', exactDetail, tip);
              this.toast('⛔ Profil vendeur introuvable dans Supabase.');
            } else if(code === '22P02'){
              tip = 'Type de colonne incompatible dans la table "ads" (ex. id uuid au lieu de text). Vérifiez le script SQL Supabase.';
              this.setPostAdError('⛔ Type de données incompatible dans "ads"', exactDetail, tip);
              this.toast('⛔ Type de données incompatible dans Supabase.');
            } else if(code === '23514'){
              tip = 'Une contrainte CHECK de la table "ads" a rejeté la ligne (ex. titre entre 2 et 160 caractères, prix >= 0, statut En_attente).';
              this.setPostAdError('⛔ Valeur refusée par une contrainte SQL (CHECK)', exactDetail, tip);
              this.toast('⛔ Valeur refusée par une contrainte Supabase.');
            } else {
              this.setPostAdError("⛔ Erreur Supabase lors de l'insertion dans \"ads\"", exactDetail, tip);
              this.toast("⛔ Impossible d'enregistrer l'annonce" + (msg ? ' : ' + msg : '.'));
            }
            return;
          }catch(e){
            const netErr = (e && e.message) ? e.message : String(e || 'Erreur réseau');
            this.setPostAdError('⛔ Erreur réseau lors de la publication sur Supabase', netErr, 'Vérifiez votre connexion internet ainsi que VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY.');
            this.toast('⚠️ Erreur réseau lors de la publication sur Supabase.');
            return;
          }
        }
        if(this.state.supabaseEnabled && this.state.userToken){
          try{
            const r = await fetch('/api/ads', { method:'POST', headers: this.authHeaders(false), body: JSON.stringify(payload) });
            const res = await r.json();
            if(res && res.ok && res.ad){
              this.clearPostAdError();
              this.state.ads.unshift(res.ad);
              this.state.postDraft = null;
              this.toast('🎉 Votre annonce a été enregistrée et est en attente de modération.');
              this.go('account','annonces');
              return;
            }
            this.setPostAdError("⛔ Échec de l'enregistrement de l'annonce", (res && (res.error || res.message)) || ('HTTP ' + r.status), '');
            this.toast("⛔ Impossible d'enregistrer l'annonce.");
            return;
          }catch(e){
            this.setPostAdError('⛔ Erreur réseau lors de la publication', (e && e.message) || String(e), '');
            this.toast('⚠️ Erreur réseau lors de la publication.');
            return;
          }
        }
        const newAd = {
          id: this.uid('ad'), ...payload, sellerId:user.id, status:'En_attente',
          badges: user.type==='pro' ? ['pro'] : [], createdAt: Date.now(), views:0
        };
        this.state.ads.unshift(newAd);
        this.state.postDraft = null;
        this.toast('🎉 Votre annonce a été publiée et est en attente de modération.');
        this.go('account','annonces');
      } finally {
        setPublishing(false);
      }
    };
    this.requireAuth(publish);
  },

  /* ---------- MON COMPTE ---------- */
  renderAccount(tab){
    if(!this.state.currentUser){ this.openLoginModal(()=>this.go('account', tab)); document.getElementById('app').innerHTML = `<div class="empty-state"><p>Veuillez vous connecter pour accéder à votre compte.</p></div>`; return; }
    const user = this.state.currentUser;
    const myAds = this.state.ads.filter(a=>a.sellerId===user.id).sort((a,b)=>b.createdAt-a.createdAt);

    let body = '';
    if(tab==='annonces'){
      body = myAds.length ? myAds.map(ad=>{
        const expired = this.isAdExpired(ad);
        const daysLeft = this.adDaysLeft(ad);
        const pillClass = expired ? 'Archivee' : ad.status;
        const pillText = expired ? '📦 Archivée (+60j)' : this.statusLabel(ad.status);
        const ageInfo = ad.status === 'Validee'
          ? (expired ? ' · masquée du public' : ` · expire dans ${daysLeft} j`)
          : '';
        return `
        <div class="my-ad-row">
          <img src="${ad.photos[0]}">
          <div class="info">
            <h4>${this.escapeHtml(ad.title)}</h4>
            <div class="meta">${this.formatAdPrice(ad)} · ${this.timeAgo(ad.createdAt)} · 👁️ ${ad.views} vues${ageInfo}</div>
            <span class="status-pill ${pillClass}">${pillText}</span>
            ${ad.badges.map(b=>`<span class="badge ${b}" style="position:static;display:inline-block;margin-left:4px;">${b}</span>`).join('')}
            ${ad.status==='Refusee' && ad.refusalReason ? `<div class="hint" style="color:var(--urgent);margin-top:4px;">${this.escapeHtml(ad.refusalReason)}</div>`:''}
          </div>
          <div class="my-ad-actions">
            ${(expired || (ad.status==='Validee' && daysLeft <= 10)) ? `<button class="btn-outline-green" onclick="App.renewAd('${ad.id}', false)">🔄 Renouveler</button>` : ''}
            <button onclick="App.go('ad','${ad.id}')">👁️ Voir</button>
            <button onclick="App.shareAd('${ad.id}')">↗ Partager</button>
            <button onclick="App.openBoostModal('${ad.id}')">🚀 Booster</button>
            <button class="btn-outline-danger" onclick="App.deleteAd('${ad.id}')">🗑️ Supprimer</button>
          </div>
        </div>`;
      }).join('') : `<div class="empty-state"><div class="emoji">📦</div><p>Vous n'avez pas encore publié d'annonce.</p></div>`;
    } else if(tab==='parametres'){
      body = `
        <div class="detail-card">
          <div class="form-row"><label>Nom</label><input type="text" value="${this.escapeHtml(user.name)}" id="setName"></div>
          <div class="form-row"><label>Téléphone</label><input type="text" value="${this.escapeHtml(user.phone)}" disabled></div>
          <div class="form-row"><label>Type de compte</label>
            <div class="radio-cards">
              <label><input type="radio" name="accType" ${user.type==='particulier'?'checked':''} onchange="App.setAccountType('particulier')"><span>👤 Particulier</span></label>
              <label><input type="radio" name="accType" ${user.type==='pro'?'checked':''} onchange="App.setAccountType('pro')"><span>🏪 Boutique Pro</span></label>
            </div>
          </div>
          <button class="btn-primary" onclick="App.saveSettings()">Enregistrer</button>
          <button class="btn-secondary" style="margin-left:8px;" onclick="App.logout()">Se déconnecter</button>
        </div>`;
    } else if(tab==='annonceur'){
      const vUrl = this.vitrineUrl(user.id);
      const vLinks = this.vitrineLinks(user.id);
      const bonus = this.vitrineBonusAds(user.id);
      const shares = this.state.vitrineShares[user.id]||0;
      const totalViews = myAds.reduce((s,a)=>s+(a.views||0),0);
      body = `
        <div class="sa-welcome">
          <h3>Bienvenue dans votre espace annonceur, ${this.escapeHtml(user.name.split(' ')[0])} 👋</h3>
          <p>Gérez votre vitrine publique, partagez-la partout et multipliez votre prospection.</p>
        </div>
        <div class="sa-stats">
          <div class="sa-stat"><b>${myAds.length}</b><span>Annonces en ligne</span></div>
          <div class="sa-stat"><b>${new Intl.NumberFormat('fr-FR').format(totalViews)}</b><span>Vues cumulées</span></div>
          <div class="sa-stat"><b>${shares}</b><span>Partages vitrine</span></div>
        </div>
        <div class="sa-card">
          <h4>🔗 Votre lien de vitrine publique</h4>
          <p class="sa-hint">Partagez ce lien sur WhatsApp, Facebook, TikTok… Les visiteurs voient votre vitrine avec vos annonces <b>+ 5 articles supplémentaires</b> — sans même avoir de compte Airbubess.</p>
          <div class="sa-link-row">
            <input class="sa-link-input" readonly value="${vUrl}" onclick="this.select()" title="Cliquez pour tout sélectionner">
            <button class="btn-primary" onclick="App.copyVitrineLink('${user.id}')">📋 Copier</button>
            <a class="btn-primary sa-wa-btn" href="${vLinks.wa}" target="_blank" rel="noopener">${this.ICONS.wa} WhatsApp</a>
            <button class="btn-secondary" onclick="App.shareVitrine('${user.id}')">↗ Partager</button>
          </div>
          <div class="sa-actions">
            <button class="btn-secondary" onclick="App.go('vitrine','${user.id}')">👁️ Voir ma vitrine</button>
          </div>
        </div>
        <div class="sa-card">
          <div class="sa-pack-head">
            <h4>🚀 Pack Prospection +5</h4>
            <label class="sa-switch"><input type="checkbox" ${this.state.vitrinePackOn?'checked':''} onchange="App.toggleVitrinePack(this.checked)"><span class="sa-slider"></span></label>
          </div>
          <p class="sa-hint">${this.state.vitrinePackOn
            ? 'Activé : votre vitrine affiche automatiquement <b>5 articles supplémentaires</b> (sélection Airbubess) en plus de vos annonces — plus de contenu, plus de visibilité, plus de contacts.'
            : 'Désactivé : votre vitrine affiche uniquement vos propres annonces. Réactivez le pack pour gagner en visibilité.'}</p>
          <div class="sa-bonus-preview">
            ${bonus.map(a=>`<div class="sa-bonus-thumb" title="${this.escapeHtml(a.title)}"><img src="${a.photos[0]}" alt=""><span>👁️ ${a.views||0}</span></div>`).join('')}
          </div>
          <p class="sa-note">La sélection évolue automatiquement avec les articles les plus vus de la plateforme.</p>
        </div>
        <div class="sa-card">
          <h4>🎁 Aperçu de votre vitrine</h4>
          <div class="sa-preview" onclick="App.go('vitrine','${user.id}')">
            <div class="avatar">${user.name.split(' ').map(n=>n[0]).slice(0,2).join('')}</div>
            <div class="sa-preview-info">
              <b>${this.escapeHtml(user.name)}</b>
              <span>${myAds.length} annonces en ligne${this.state.vitrinePackOn?' · + 5 articles bonus':''} · Vendeur actif</span>
            </div>
            <span class="sa-preview-go">Ouvrir ›</span>
          </div>
          <p class="sa-note">💡 Astuce : ajoutez votre lien de vitrine dans la bio de vos réseaux sociaux et vos statuts WhatsApp pour être retrouvé partout.</p>
        </div>`;
    }

    document.getElementById('app').innerHTML = `
      ${user.type==='pro' ? `<div class="shop-header"><div class="avatar">${user.name.split(' ').map(n=>n[0]).slice(0,2).join('')}</div>
        <div><h2 style="margin:0;">${this.escapeHtml(user.name)}</h2><p style="margin:4px 0 0;opacity:.9;">Boutique Pro · ${myAds.length} annonces</p></div></div>`
        : `<div class="section-title"><h2>Bonjour, ${this.escapeHtml(user.name)} 👋</h2></div>`}
      <div class="tabs">
        <button class="tab-btn ${tab==='annonces'?'active':''}" onclick="App.go('account','annonces')">Mes annonces (${myAds.length})</button>
        <button class="tab-btn ${tab==='annonceur'?'active':''}" onclick="App.go('account','annonceur')">🏪 Espace Annonceur</button>
        <button class="tab-btn ${tab==='parametres'?'active':''}" onclick="App.go('account','parametres')">Paramètres</button>
      </div>
      ${body}
    `;
    this.refreshFavCount();
  },
  setAccountType(t){ this.state.currentUser.type = t; },
  async saveSettings(){
    const newName = document.getElementById('setName').value.trim() || this.state.currentUser.name;
    this.state.currentUser.name = newName;
    if(this.isDirectSupabaseReady() && this.state.userToken && this.state.currentUser?.id){
      try{
        const res = await this.sbRestFetch('/profiles?id=eq.' + encodeURIComponent(this.state.currentUser.id), {
          method:'PATCH',
          headers:{ 'Prefer':'return=representation' },
          body: JSON.stringify({ name: newName.slice(0, 120), type: this.state.currentUser.type === 'pro' ? 'pro' : 'particulier' })
        });
        if(res.ok && Array.isArray(res.data) && res.data[0]){
          this.state.currentUser = this.sbMapProfile(res.data[0]);
        }
      }catch(e){ /* silencieux */ }
    } else if(this.state.supabaseEnabled && this.state.userToken){
      try{
        const r = await fetch('/api/auth/profile', { method:'PATCH', headers: this.authHeaders(false), body: JSON.stringify({ name: newName, type: this.state.currentUser.type }) });
        const d = await r.json();
        if(d && d.ok && d.user) this.state.currentUser = d.user;
      }catch(e){ /* silencieux */ }
    }
    document.getElementById('accountLabel').textContent = this.state.currentUser.name.split(' ')[0];
    this.toast('Paramètres enregistrés ✅');
    this.go('account','parametres');
  },
  async deleteAd(adId){
    if(!confirm('Supprimer définitivement cette annonce ?')) return;
    if(this.isDirectSupabaseReady() && this.state.userToken){
      try{
        await this.sbRestFetch('/ads?id=eq.' + encodeURIComponent(adId), { method:'DELETE' });
      }catch(e){ /* silencieux */ }
    } else if(this.state.supabaseEnabled && this.state.userToken){
      try{
        await fetch('/api/ads/' + encodeURIComponent(adId), { method:'DELETE', headers: this.authHeaders(false) });
      }catch(e){ /* silencieux */ }
    }
    this.state.ads = this.state.ads.filter(a=>a.id!==adId);
    this.toast('Annonce supprimée.');
    this.go('account','annonces');
  },
  openBoostModal(adId){
    this.openModal(`
      <button class="modal-close" onclick="App.closeModal()">✕</button>
      <h3>Booster mon annonce 🚀</h3>
      <p class="sub">Simulez une mise en avant pour gagner en visibilité (paiement simulé).</p>
      <div class="radio-cards" style="flex-direction:column;">
        <label style="text-align:left;display:flex;justify-content:space-between;" onclick="App.boostAd('${adId}', null)"><span>🔝 Remontée simple — Gratuit</span></label>
        <label style="text-align:left;display:flex;justify-content:space-between;" onclick="App.boostAd('${adId}', 'urgent')"><span>🔴 Badge Urgent — 1 000 FCFA</span></label>
        <label style="text-align:left;display:flex;justify-content:space-between;" onclick="App.boostAd('${adId}', 'premium')"><span>🟡 Badge Premium — 2 500 FCFA</span></label>
      </div>
    `);
  },
  async boostAd(adId, badge){
    const ad = this.state.ads.find(a=>a.id===adId);
    if(!ad) return;
    ad.createdAt = Date.now();
    if(badge && !ad.badges.includes(badge)){
      ad.badges.push(badge);
      this.state.simulatedRevenue = (this.state.simulatedRevenue||0) + (badge==='urgent' ? 1000 : 2500);
    }
    if(this.isDirectSupabaseReady() && this.state.userToken){
      this.sbRestFetch('/ads?id=eq.' + encodeURIComponent(adId), {
        method:'PATCH',
        body: JSON.stringify({ badges: ad.badges, updated_at: new Date().toISOString() })
      }).catch(()=>{});
    } else if(this.state.supabaseEnabled && this.state.userToken){
      fetch('/api/ads/' + encodeURIComponent(adId), { method:'PATCH', headers: this.authHeaders(false), body: JSON.stringify({ bump:true, badges: ad.badges }) }).catch(()=>{});
    }
    this.closeModal();
    this.toast(badge ? `Paiement simulé effectué ✅ Badge "${badge}" activé.` : 'Votre annonce a été remontée en tête de liste ✅');
    this.go('account','annonces');
  },

  /* ---------- CHAT SIMULÉ ---------- */
  startChatWithAd(adId){
    this.requireAuth(async ()=>{
      const ad = this.state.ads.find(a=>a.id===adId);
      if(!ad) return;
      const seller = this.userById(ad.sellerId) || { id: ad.sellerId, name:'Vendeur' };
      const me = this.state.currentUser;
      const firstText = `Bonjour, je suis intéressé(e) par votre annonce : ${ad.title}`;
      if(this.isDirectSupabaseReady() && this.state.userToken){
        try{
          const existRes = await this.sbRestFetch('/conversations?select=*&ad_id=eq.' + encodeURIComponent(ad.id) + '&buyer_id=eq.' + encodeURIComponent(me.id), { method:'GET' });
          let convRow = (existRes.ok && Array.isArray(existRes.data)) ? existRes.data[0] : null;
          if(!convRow){
            const cRes = await this.sbRestFetch('/conversations', {
              method:'POST',
              headers:{ 'Prefer':'return=representation' },
              body: JSON.stringify({
                id: this.sbGenId('c'),
                ad_id: ad.id,
                ad_title: String(ad.title || '').slice(0, 160),
                buyer_id: me.id,
                seller_id: ad.sellerId
              })
            });
            if(cRes.ok && Array.isArray(cRes.data) && cRes.data[0]) convRow = cRes.data[0];
          }
          if(convRow){
            await this.sbRestFetch('/messages', {
              method:'POST',
              body: JSON.stringify({
                id: this.sbGenId('m'),
                conversation_id: convRow.id,
                sender_id: me.id,
                sender_name: me.name || 'Utilisateur',
                recipient_id: ad.sellerId,
                text: firstText,
                kind: 'contact',
                read: false
              })
            });
            if(ad.sellerId && ad.sellerId !== me.id){
              this.pushNotify({ to: ad.sellerId, fromId: me.id, fromName: me.name, adId: ad.id, adTitle: ad.title, convId: convRow.id, text: firstText, kind: 'contact' });
            }
            this.state.chats = await this.sbLoadUserChats(me.id);
            this.state.activeChatId = convRow.id;
            this.toast('✅ Message envoyé — le vendeur est notifié.');
            this.go('chat', convRow.id);
            return;
          }
        }catch(e){ /* fallback local */ }
      } else if(this.state.supabaseEnabled && this.state.userToken){
        try{
          const r = await fetch('/api/chats', {
            method:'POST', headers: this.authHeaders(false),
            body: JSON.stringify({ adId: ad.id, sellerId: ad.sellerId, adTitle: ad.title, text: firstText })
          });
          const d = await r.json();
          if(d && d.ok){
            if(Array.isArray(d.chats)) this.state.chats = d.chats;
            this.state.activeChatId = d.convId;
            this.toast('✅ Message envoyé — le vendeur est notifié.');
            this.go('chat', d.convId);
            return;
          }
        }catch(e){ /* fallback local */ }
      }
      let conv = this.state.chats.find(c=>c.adId===adId);
      if(!conv){
        conv = { id:this.uid('c'), adId:ad.id, adTitle:ad.title, withId:seller.id, withName:seller.name, messages:[
          {from:'me', text:firstText, time:"À l'instant"}
        ]};
        this.state.chats.unshift(conv);
        this.pushNotify({ to:seller.id, fromId:me.id, fromName:me.name, adId:ad.id, adTitle:ad.title, convId:conv.id, text:firstText, kind:'contact' });
        this.toast('✅ Prise de contact envoyée — le vendeur est notifié en temps réel.');
      }
      this.state.activeChatId = conv.id;
      this.go('chat', conv.id);
    });
  },
  renderChat(convId){
    if(!this.state.currentUser){
      if(convId) this.state.pendingChatId = convId; // arrivée via notification → on mémorise la cible
      document.getElementById('app').innerHTML = `<div class="empty-state"><div class="emoji">💬</div><p>Connectez-vous pour accéder à votre messagerie.</p>
        <button class="btn-primary" onclick="App.openLoginModal(()=>App.go('chat'))">Se connecter</button></div>`;
      return;
    }
    if(convId) this.state.activeChatId = convId;
    if(this.state.pendingChatId) this.state.activeChatId = this.state.pendingChatId; // cible notifiée : on l'attend même si pas encore synchronisée
    if(!this.state.chats.find(c=>c.id===this.state.activeChatId) && this.state.chats.length && !this.state.pendingChatId) this.state.activeChatId = this.state.chats[0].id;
    const active = this.state.chats.find(c=>c.id===this.state.activeChatId);
    if(active){ this.state.pendingChatId = null; this.markConvRead(active.id); } // conversation vue → notifications associées lues

    document.getElementById('app').innerHTML = `
      <div class="section-title"><h2>Messagerie</h2></div>
      <div class="chat-layout">
        <div class="chat-list">
          ${this.state.chats.map(c=>{
            const last = c.messages[c.messages.length-1];
            return `<div class="chat-list-item ${active&&c.id===active.id?'active':''}" onclick="App.go('chat','${c.id}')">
              <div class="avatar" style="width:36px;height:36px;font-size:13px;">${c.withName.split(' ').map(n=>n[0]).slice(0,2).join('')}</div>
              <div><div class="name">${this.escapeHtml(c.withName)}</div><div class="preview">${this.escapeHtml(last?last.text:'')}</div></div>
            </div>`;
          }).join('')}
        </div>
        <div class="chat-window">
          ${active ? `
          <div class="chat-window-head">
            <div class="avatar" style="width:36px;height:36px;font-size:13px;">${active.withName.split(' ').map(n=>n[0]).slice(0,2).join('')}</div>
            <div><div style="font-weight:700;font-size:13.5px;">${this.escapeHtml(active.withName)}</div>
            <div style="font-size:11.5px;color:var(--text-muted);">à propos de : ${this.escapeHtml(active.adTitle)}</div></div>
          </div>
          <div class="chat-messages" id="chatMessages">
            ${active.messages.map(m=>`<div class="msg ${m.from==='me'?'me':'them'}">${this.escapeHtml(m.text)}</div>`).join('')}
          </div>
          <div class="chat-input-row">
            <input type="text" id="chatInput" placeholder="Écrivez un message..." onkeydown="if(event.key==='Enter') App.sendChatMessage()">
            <button onclick="App.sendChatMessage()">➤</button>
          </div>` : (this.state.pendingChatId
            ? `<div class="empty-state"><div class="emoji">⏳</div><p>Synchronisation de la conversation…<br><span style="font-size:12px;color:var(--text-muted);">Elle arrive depuis un autre appareil, cela ne prend que quelques secondes.</span></p></div>`
            : `<div class="empty-state"><p>Aucune conversation.</p></div>`)}
        </div>
      </div>
    `;
    const box = document.getElementById('chatMessages');
    if(box) box.scrollTop = box.scrollHeight;
  },
  async sendChatMessage(){
    const input = document.getElementById('chatInput');
    const text = input.value.trim();
    if(!text) return;
    const conv = this.state.chats.find(c=>c.id===this.state.activeChatId);
    if(!conv) return;
    conv.messages.push({from:'me', text, time:"À l'instant"});
    input.value='';
    this.renderChat();
    if(this.isDirectSupabaseReady() && this.state.userToken && this.state.currentUser?.id){
      const me = this.state.currentUser;
      try{
        await this.sbRestFetch('/messages', {
          method:'POST',
          body: JSON.stringify({
            id: this.sbGenId('m'),
            conversation_id: conv.id,
            sender_id: me.id,
            sender_name: me.name || 'Utilisateur',
            recipient_id: conv.withId || null,
            text: text.slice(0, 2000),
            kind: 'message',
            read: false
          })
        });
        await this.sbRestFetch('/conversations?id=eq.' + encodeURIComponent(conv.id), {
          method:'PATCH',
          body: JSON.stringify({ updated_at: new Date().toISOString() })
        }).catch(()=>{});
        if(conv.withId && conv.withId !== me.id){
          this.pushNotify({ to: conv.withId, fromId: me.id, fromName: me.name, adId: conv.adId, adTitle: conv.adTitle, convId: conv.id, text, kind: 'message' });
        }
      }catch(e){ /* silencieux */ }
      return;
    }
    if(this.state.supabaseEnabled && this.state.userToken){
      try{
        await fetch('/api/chats/' + encodeURIComponent(conv.id) + '/messages', {
          method:'POST', headers: this.authHeaders(false), body: JSON.stringify({ text })
        });
      }catch(e){ /* silencieux */ }
      return;
    }
    const me = this.state.currentUser;
    if(me && conv.withId && conv.withId !== me.id){
      this.pushNotify({ to:conv.withId, fromId:me.id, fromName:me.name, adId:conv.adId, adTitle:conv.adTitle, convId:conv.id, text, kind:'message' });
    }
    setTimeout(()=>{
      const reply = CHAT_REPLIES[Math.floor(Math.random()*CHAT_REPLIES.length)];
      conv.messages.push({from:'them', text: reply, time:"À l'instant"});
      if(this.state.activeChatId === conv.id) this.renderChat();
    }, 1200);
  },

  /* ---------- NOTIFICATIONS TEMPS RÉEL ---------- */
  async initNotificationSystem(){
    // Service worker : requis pour les notifications (surtout sur mobile Android)
    if('serviceWorker' in navigator){
      try{ this._swReg = await navigator.serviceWorker.register('/sw.js'); }catch(e){ /* fallback : Notification() simple */ }
    }
    // Clic sur une notification navigateur alors que l'app est déjà ouverte
    if(navigator.serviceWorker){
      navigator.serviceWorker.addEventListener('message', (ev)=>{
        if(ev.data && ev.data.type==='airbubees-navigate' && ev.data.hash){
          const parts = String(ev.data.hash).split(':');
          this.openNotifTarget(parts[1]);
        }
      });
    }
    this.startNotifPolling();
  },
  startNotifPolling(){
    if(this._notifTimer) clearInterval(this._notifTimer);
    this._notifTimer = setInterval(()=>this.pollNotifs(), 8000); // synchro régulière (l'instantané est assuré par le SSE)
    this.pollNotifs();
  },
  connectNotifStream(){
    // Sur hébergement statique connecté directement à Supabase, le polling périodique remplace le SSE serveur.
    if(this.isDirectSupabaseReady()){ this.disconnectNotifStream(); return; }
    // Canal temps réel Server-Sent Events : pousse les notifications dès leur création,
    // même quand l'onglet est en arrière-plan (pas de throttling des timers).
    if(!('EventSource' in window)) return;
    this.disconnectNotifStream();
    const me = this.state.currentUser;
    if(!me) return;
    try{
      const es = new EventSource('/api/notifications/stream?userId='+encodeURIComponent(me.id));
      this._notifEs = es;
      es.onmessage = (ev)=>{
        try{
          const n = JSON.parse(ev.data);
          if(!n || !n.id || this.state.notifs.some(x=>x.id===n.id)) return;
          this.state.notifs.unshift(n);
          this.processNotifs();
          this.updateNotifBadge();
        }catch(e){ /* payload invalide : ignoré */ }
      };
      es.onerror = ()=>{ /* reconnexion automatique native d'EventSource */ };
    }catch(e){ /* SSE indisponible : le polling prend le relais */ }
  },
  disconnectNotifStream(){
    if(this._notifEs){ try{ this._notifEs.close(); }catch(e){} this._notifEs = null; }
  },
  async pollNotifs(){
    const me = this.state.currentUser;
    if(!me) return;
    if(this.isDirectSupabaseReady()){
      if(!this.state.userToken) return;
      try{
        const res = await this.sbRestFetch('/notifications?select=*&user_id=eq.' + encodeURIComponent(me.id) + '&order=created_at.desc&limit=50', { method:'GET' });
        if(!res.ok || !Array.isArray(res.data)) return;
        this.state.notifs = res.data.map(n=>this.sbMapNotif(n));
        this.processNotifs();
        this.updateNotifBadge();
      }catch(e){ /* silencieux */ }
      return;
    }
    try{
      const r = await fetch('/api/notifications?userId='+encodeURIComponent(me.id), { headers: this.authHeaders(false), cache:'no-store' });
      if(!r.ok) return;
      const data = await r.json();
      if(!data || !data.ok) return;
      this.state.notifs = data.notifications || [];
      this.processNotifs();
      this.updateNotifBadge();
    }catch(e){ /* serveur momentanément indisponible : silencieux */ }
  },
  processNotifs(){
    if(!this._notifSeen) this._notifSeen = new Set();
    const newOnes = [];
    for(const n of this.state.notifs){
      if(this._notifSeen.has(n.id)) continue;
      this._notifSeen.add(n.id);
      newOnes.push(n);
      // 1. Matérialiser la conversation localement (elle suit l'annonceur sur tous ses appareils)
      let conv = this.state.chats.find(c=>c.id===n.convId);
      if(!conv){
        conv = { id:n.convId, adId:n.adId, adTitle:n.adTitle, withId:n.fromId, withName:n.fromName, messages:[] };
        this.state.chats.unshift(conv);
      }
      // 2. Ajouter le message reçu s'il n'est pas déjà présent
      if(n.text && !conv.messages.some(m=>m.from==='them' && m.text===n.text)){
        conv.messages.push({ from:'them', text:n.text, time:"À l'instant" });
      }
    }
    if(!newOnes.length) return;
    // 3. Alerte utilisateur : toast + notification navigateur (au plus 1 par cycle, si non lues)
    const unread = newOnes.filter(n=>!n.read);
    if(unread.length){
      const n = unread[0];
      const onChat0 = (location.hash.replace('#','')||'').startsWith('chat');
      const viewingThisConv = onChat0 && this.state.activeChatId === n.convId;
      if(!viewingThisConv){
        this.toast(n.kind==='contact'
          ? `🛎️ ${n.fromName} s'intéresse à votre annonce !`
          : `💬 Nouveau message de ${n.fromName}`);
        this.showBrowserNotification(n);
      }
    }
    // 4. Rafraîchir la messagerie si elle est ouverte (sans écraser la saisie en cours)
    const onChat = (location.hash.replace('#','')||'').startsWith('chat');
    if(onChat){
      const inp = document.getElementById('chatInput');
      if(!inp || document.activeElement!==inp) this.renderChat();
    }
  },
  async showBrowserNotification(n){
    try{
      if(!('Notification' in window) || Notification.permission!=='granted') return;
      const title = n.kind==='contact' ? '🛎️ Airbubess — Nouveau client intéressé' : '💬 Airbubess — Nouveau message';
      const body = `${n.fromName} · ${n.adTitle}` + (n.text ? `\n${n.text}` : '');
      const options = {
        body,
        icon:'/icon.png', badge:'/icon.png',
        tag:'airbubees-'+n.convId,
        data:{ url: location.origin + location.pathname + '#chat:' + n.convId, hash:'chat:'+n.convId }
      };
      if(this._swReg && this._swReg.showNotification){
        await this._swReg.showNotification(title, options);
      } else {
        const notif = new Notification(title, options);
        notif.onclick = ()=>{ window.focus(); this.openNotifTarget(n.convId); };
      }
    }catch(e){ /* jamais bloquant */ }
  },
  openNotifTarget(convId){
    if(!convId) return;
    this.markConvRead(convId);
    this.closeModal();
    this.go('chat', convId);
  },
  async askPushPermission(){
    try{
      if(!('Notification' in window)) return;
      if(Notification.permission === 'default'){
        const perm = await Notification.requestPermission();
        if(perm==='granted') this.toast('🔔 Notifications activées ! Vous recevrez les alertes en temps réel.');
      }
    }catch(e){ /* refusé ou non supporté */ }
  },
  async pushNotify(payload){
    if(this.isDirectSupabaseReady()){
      if(!this.state.userToken || !payload?.to) return false;
      try{
        const res = await this.sbRestFetch('/notifications', {
          method:'POST',
          body: JSON.stringify({
            id: this.sbGenId('n'),
            user_id: payload.to,
            from_id: payload.fromId || this.state.currentUser?.id || null,
            from_name: payload.fromName || this.state.currentUser?.name || '',
            ad_id: payload.adId || null,
            ad_title: payload.adTitle || '',
            conv_id: payload.convId || null,
            text: String(payload.text || '').slice(0, 1000),
            kind: payload.kind === 'contact' ? 'contact' : 'message',
            read: false
          })
        });
        return res.ok;
      }catch(e){ return false; }
    }
    try{
      const r = await fetch('/api/notifications', { method:'POST', headers: this.authHeaders(false), body: JSON.stringify(payload) });
      return r.ok;
    }catch(e){ return false; }
  },
  async markConvRead(convId){
    const me = this.state.currentUser;
    if(!me || !convId) return;
    let changed = false;
    this.state.notifs.forEach(n=>{ if(n.convId===convId && !n.read){ n.read = true; changed = true; } });
    if(changed) this.updateNotifBadge();
    if(this.isDirectSupabaseReady()){
      if(!this.state.userToken) return;
      try{
        await this.sbRestFetch('/notifications?user_id=eq.' + encodeURIComponent(me.id) + '&conv_id=eq.' + encodeURIComponent(convId), {
          method:'PATCH',
          body: JSON.stringify({ read: true })
        });
      }catch(e){}
      return;
    }
    try{ await fetch('/api/notifications', { method:'PATCH', headers: this.authHeaders(false), body: JSON.stringify({ userId: me.id, convId }) }); }catch(e){}
  },
  async markAllNotifsRead(){
    const me = this.state.currentUser;
    if(!me) return;
    this.state.notifs.forEach(n=>{ n.read = true; });
    this.updateNotifBadge();
    if(this.isDirectSupabaseReady()){
      if(!this.state.userToken) return;
      try{
        await this.sbRestFetch('/notifications?user_id=eq.' + encodeURIComponent(me.id) + '&read=eq.false', {
          method:'PATCH',
          body: JSON.stringify({ read: true })
        });
      }catch(e){}
      return;
    }
    try{ await fetch('/api/notifications', { method:'PATCH', headers: this.authHeaders(false), body: JSON.stringify({ userId: me.id }) }); }catch(e){}
  },
  updateNotifBadge(){
    const el = document.getElementById('notifCount');
    if(!el) return;
    const unreadNotifs = this.state.notifs.filter(n=>!n.read).length;
    const unreadAlerts = (this.state.searchAlertNotifs || []).filter(n=>!n.read).length;
    const unread = unreadNotifs + unreadAlerts;
    el.textContent = unread > 99 ? '99+' : String(unread);
    el.classList.toggle('hidden', unread===0);
    const cb = document.getElementById('chatBadge');
    if(cb){
      const convs = new Set(this.state.notifs.filter(n=>!n.read && n.convId).map(n=>n.convId));
      cb.textContent = String(convs.size);
      cb.classList.toggle('hidden', convs.size===0);
    }
  },
  notifTime(ts){
    const d = Date.now() - ts;
    if(d < 60000) return "À l'instant";
    if(d < 3600000) return 'il y a ' + Math.floor(d/60000) + ' min';
    const t = new Date(ts);
    const hhmm = String(t.getHours()).padStart(2,'0') + ':' + String(t.getMinutes()).padStart(2,'0');
    if(d < 86400000) return hhmm;
    return t.toLocaleDateString('fr-FR', { day:'numeric', month:'short' }) + ' · ' + hhmm;
  },
  openNotifPanel(){
    const list = this.state.currentUser ? this.state.notifs : [];
    const alertNotifs = this.state.searchAlertNotifs || [];
    const savedAlerts = this.state.searchAlerts || [];
    const canAsk = ('Notification' in window) && Notification.permission!=='granted';

    const alertNotifsHtml = alertNotifs.map(n => `
      <div class="notif-item ${n.read?'':'unread'}" onclick="App.openSearchAlertAd('${n.id}','${n.adId}')">
        <div class="notif-ico ico-alert">🔔</div>
        <div class="notif-txt">
          <div class="notif-title">Nouvelle annonce · ${this.escapeHtml(n.alertLabel)}</div>
          <div class="notif-sub">${this.escapeHtml(n.adTitle)}</div>
          <div class="notif-msg">${n.adGratuit?'Gratuit':(!Number(n.adPrice||0)?'Sur devis':this.fmtPrice(n.adPrice))}${n.adLoc?' · 📍 '+this.escapeHtml(n.adLoc):''}</div>
          <div class="notif-time">${this.notifTime(n.ts)}</div>
        </div>
        ${n.read?'':'<span class="notif-dot"></span>'}
      </div>`).join('');

    const msgNotifsHtml = list.map(n=>{
      const label = n.kind==='contact'
        ? `${this.escapeHtml(n.fromName)} s'intéresse à votre annonce`
        : `${this.escapeHtml(n.fromName)} vous a écrit`;
      return `<div class="notif-item ${n.read?'':'unread'}" onclick="App.openNotifTarget('${n.convId}')">
        <div class="notif-ico ${n.kind==='contact'?'ico-contact':'ico-msg'}">${n.kind==='contact'?'🛎️':'💬'}</div>
        <div class="notif-txt">
          <div class="notif-title">${label}</div>
          <div class="notif-sub">${this.escapeHtml(n.adTitle)}</div>
          ${n.text?`<div class="notif-msg">« ${this.escapeHtml(n.text)} »</div>`:''}
          <div class="notif-time">${this.notifTime(n.ts)}</div>
        </div>
        ${n.read?'':'<span class="notif-dot"></span>'}
      </div>`;
    }).join('');

    const hasNotifs = Boolean(alertNotifs.length || list.length);
    const savedAlertsHtml = savedAlerts.length ? `
      <div class="saved-alerts-box">
        <h4>📌 Mes alertes de recherche (${savedAlerts.length})</h4>
        ${savedAlerts.map(a => `
          <div class="saved-alert-item">
            <div class="saved-alert-info">
              <b title="${this.escapeHtml(a.label)}">${this.escapeHtml(a.label)}</b>
              <span>Créée ${this.timeAgo(a.createdAt)}</span>
            </div>
            <div class="saved-alert-actions">
              <button type="button" onclick="App.openSavedSearchAlert('${a.id}')">Voir</button>
              <button type="button" class="sa-del" title="Supprimer cette alerte" onclick="App.deleteSearchAlert('${a.id}')">✕</button>
            </div>
          </div>`).join('')}
      </div>` : '';

    this.openModal(`
      <button class="modal-close" onclick="App.closeModal()">✕</button>
      <h3>🔔 Alertes & notifications</h3>
      ${canAsk ? `<button class="notif-enable-btn" onclick="App.askPushPermission()">📲 Activer les notifications push sur cet appareil</button>` : ''}
      ${hasNotifs ? `
        <div class="notif-list">
          ${alertNotifsHtml}
          ${msgNotifsHtml}
        </div>
        <div class="notif-actions">
          <button class="btn-secondary" onclick="App.markAllNotifsRead(); App.markAllSearchAlertsRead(); App.openNotifPanel();">✓ Tout marquer comme lu</button>
          ${this.state.currentUser ? `<button class="btn-secondary" onclick="App.closeModal(); App.go('chat')">💬 Ouvrir la messagerie</button>` : ''}
        </div>`
      : `<div class="notif-empty"><div class="emoji">🔕</div><p>Aucune alerte pour le moment.<br>Cliquez sur « Créer une alerte pour cette recherche » sur la page des annonces pour être prévenu des nouveautés.</p></div>`}
      ${savedAlertsHtml}
      ${!this.state.currentUser ? `<div style="margin-top:14px;text-align:center;"><button class="btn-primary" onclick="App.closeModal(); App.openLoginModal(()=>{ App.openNotifPanel(); })">Se connecter pour vos messages vendeurs</button></div>` : ''}
    `);
  },

  /* ---------- ADMIN INVISIBLE (accès uniquement via Ctrl + Alt + A) ---------- */
  openAdminAccess(){
    this.closeModal();
    this.go('admin', 'overview');
  },

  /* ---------- TABLEAU DE BORD ADMIN (accès restreint et surveillé) ---------- */
  renderAdmin(tab){
    tab = tab || this.state.adminTab || 'overview';
    // Accès strictement lié à une session serveur valide (identifiant + mot de passe).
    // Aucune aide, aucun indice : les identifiants ne figurent nulle part sur le site.
    if(!this.state.adminAuthed){
      this.renderAdminLogin();
      return;
    }
    if(this.state.adminTab !== tab){
      this.clearAdminConfigError();
      if(this.state.adminTab === 'site'){
        this.state.siteFormDraft = null;
        this.state.footerPagesDraft = null;
      }
    }
    this.state.adminTab = tab;
    if(this.isDirectSupabaseReady() && this.state.adminToken && (tab === 'annonces' || tab === 'overview')){
      this.refreshAdminAds(false);
    }
    if(this.isDirectSupabaseReady() && this.state.adminToken && tab === 'bannieres' && !this.state.pubBannerAdminLoading && this.state.pubBannerAdminList === null){
      this.loadAdminPubBanners(false);
    }
    if(this.isDirectSupabaseReady() && ['credit','youtube','site','parametres'].includes(tab)){
      this.refreshAppConfig(false);
    }
    const ads = this.state.ads;
    const users = this.state.users;
    const pending = ads.filter(a=>a.status==='En_attente').length;
    const reports = this.state.reports.filter(r=>!r.resolved);

    let content = '';
    if(tab==='overview'){
      const byCat = CATEGORIES.map(c=>({name:c.name, icon:c.icon, count: ads.filter(a=>a.category===c.id && this.isPublicAd(a)).length}));
      const maxCount = Math.max(1, ...byCat.map(c=>c.count));
      const recentUsers = [...users].slice(-5).reverse();
      content = `
        <div class="mod-stats">
          <div class="mod-stat"><div class="num">${users.length}</div><div class="label">Utilisateurs</div></div>
          <div class="mod-stat"><div class="num">${ads.length}</div><div class="label">Annonces totales</div></div>
          <div class="mod-stat"><div class="num">${pending}</div><div class="label">En attente</div></div>
          <div class="mod-stat"><div class="num">${this.fmtPrice(this.state.simulatedRevenue||0)}</div><div class="label">Revenu simulé (boosts)</div></div>
        </div>
        <div class="adm-quick">
          <button class="btn-primary" onclick="App.state.adminAdFilter='En_attente'; App.go('admin','annonces')">✅ Modérer ${pending} annonce${pending>1?'s':''} en attente</button>
          <button class="btn-secondary" onclick="App.go('admin','statistiques')">📈 Statistiques détaillées</button>
          <button class="btn-secondary" onclick="App.go('admin','signalements')">🚩 Signalements (${reports.length})</button>
          <button class="btn-secondary" onclick="App.go('admin','bannieres')">📣 Bannières Pub</button>
          <button class="btn-secondary" onclick="App.go('admin','credit')">🏦 Simulateur de crédit</button>
          <button class="btn-secondary" onclick="App.go('admin','youtube')">▶️ Bannière YouTube</button>
          <button class="btn-secondary" onclick="App.go('admin','site')">🎨 Site & Footer</button>
        </div>
        <h3 style="margin-top:26px;">Annonces validées par catégorie</h3>
        <div class="admin-bars">
          ${byCat.map(c=>`<div class="admin-bar-row">
            <span class="admin-bar-label">${c.icon} ${c.name}</span>
            <div class="admin-bar-track"><div class="admin-bar-fill" style="width:${(c.count/maxCount*100)}%;"></div></div>
            <span class="admin-bar-count">${c.count}</span>
          </div>`).join('')}
        </div>
        <h3 style="margin-top:26px;">Derniers inscrits</h3>
        <table class="mod-table">
          <thead><tr><th>Nom</th><th>Contact</th><th>Type</th></tr></thead>
          <tbody>
            ${recentUsers.map(u=>`<tr><td>${this.escapeHtml(u.name)}</td><td>${this.escapeHtml(u.email||u.phone||'—')}</td><td>${u.role==='admin'?'🛡️ Admin':(u.type==='pro'?'🏪 Boutique Pro':'👤 Particulier')}</td></tr>`).join('')}
          </tbody>
        </table>
      `;
    } else if(tab==='utilisateurs'){
      content = `
        <h3 style="margin-top:0;">Gestion des utilisateurs (${users.length})</h3>
        <table class="mod-table">
          <thead><tr><th>Nom</th><th>Contact</th><th>Type</th><th>Annonces</th><th>Statut</th><th>Actions</th></tr></thead>
          <tbody>
            ${users.map(u=>{
              const count = ads.filter(a=>a.sellerId===u.id).length;
              const isAdmin = u.role==='admin';
              return `<tr>
                <td>${this.escapeHtml(u.name)}</td>
                <td>${this.escapeHtml(u.email||u.phone||'—')}</td>
                <td>${isAdmin?'🛡️ Admin':(u.type==='pro'?'🏪 Pro':'👤 Particulier')}</td>
                <td>${count}</td>
                <td>${u.blocked?'<span class="status-pill Refusee">Bloqué</span>':'<span class="status-pill Validee">Actif</span>'}</td>
                <td><div class="mod-actions">
                  ${isAdmin ? '<span style="color:var(--text-muted);font-size:11.5px;">—</span>' : `
                    <button onclick="App.toggleUserBlock('${u.id}')">${u.blocked?'Débloquer':'Bloquer'}</button>
                    <button onclick="App.toggleUserType('${u.id}')">${u.type==='pro'?'Passer Particulier':'Passer Pro'}</button>
                    <button class="reject" onclick="App.deleteUser('${u.id}')">Supprimer</button>
                  `}
                </div></td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      `;
    } else if(tab==='annonces'){
      content = this.adsManagementHTML(ads);
    } else if(tab==='statistiques'){
      content = this.statsManagementHTML(ads, users);
    } else if(tab==='messages'){
      content = this.messagesManagementHTML();
    } else if(tab==='signalements'){
      if(this.isDirectSupabaseReady() && !this._adReportsLoading && !this._adReportsLoadedAt){
        this._adReportsLoading = true;
        this.loadAdminAdReports().finally(()=>{
          this._adReportsLoading = false;
          this._adReportsLoadedAt = Date.now();
          if((this.state.adminTab || '') === 'signalements') this.renderAdmin('signalements');
        });
      }
      content = this.reportsManagementHTML(reports);
    } else if(tab==='bannieres'){
      content = this.adminBannersHTML();
    } else if(tab==='credit'){
      content = this.adminCreditHTML();
    } else if(tab==='youtube'){
      content = this.adminYouTubeHTML();
    } else if(tab==='site'){
      content = this.adminSiteHTML();
    } else if(tab==='parametres'){
      const st = this.state.siteSettings || this.FALLBACK_SITE;
      content = `
        ${this.adminConfigErrorHTML()}
        <div class="detail-card">
          <div class="form-row"><label>Nom du site</label><input type="text" value="${this.escapeHtml(st.logoName||'Airbubess')}" id="admSiteName"></div>
          <div class="form-row"><label>Email support</label><input type="text" value="${this.escapeHtml(st.supportEmail||'support@airbubess.sn')}" id="admSupportEmail"></div>
          <div class="form-row"><label class="checkbox-row"><input type="checkbox" id="admAllowPro" ${st.allowProSignup!==false?'checked':''}> Autoriser les inscriptions Boutique Pro</label></div>
          <div class="form-row"><label class="checkbox-row"><input type="checkbox" id="admAllowEmail" ${st.allowEmailLogin!==false?'checked':''}> Autoriser la connexion par email</label></div>
          <button class="btn-primary" onclick="App.saveAdminSiteParams()">Enregistrer</button>
        </div>
      `;
    }

    document.getElementById('app').innerHTML = `
      <div class="section-title"><h2>🛡️ Tableau de bord Admin</h2></div>
      <div class="admin-layout">
        <aside class="admin-sidebar">
          <button class="admin-nav-btn ${tab==='overview'?'active':''}" onclick="App.go('admin','overview')">📊 Vue d'ensemble</button>
          <button class="admin-nav-btn ${tab==='utilisateurs'?'active':''}" onclick="App.go('admin','utilisateurs')">👥 Utilisateurs</button>
          <button class="admin-nav-btn ${tab==='annonces'?'active':''}" onclick="App.go('admin','annonces')">📦 Annonces${pending?` <span class="badge-count-inline">${pending}</span>`:''}</button>
          <button class="admin-nav-btn ${tab==='statistiques'?'active':''}" onclick="App.go('admin','statistiques')">📈 Statistiques</button>
          <button class="admin-nav-btn ${tab==='messages'?'active':''}" onclick="App.go('admin','messages')">💬 Messages${this.state.chats.length?` <span class="badge-count-inline">${this.state.chats.length}</span>`:''}</button>
          <button class="admin-nav-btn ${tab==='signalements'?'active':''}" onclick="App.go('admin','signalements')">🚩 Signalements${reports.length?` <span class="badge-count-inline">${reports.length}</span>`:''}</button>
          <button class="admin-nav-btn ${tab==='bannieres'?'active':''}" onclick="App.go('admin','bannieres')">📣 Bannières Pub</button>
          <button class="admin-nav-btn ${tab==='credit'?'active':''}" onclick="App.go('admin','credit')">🏦 Partenaires Crédit</button>
          <button class="admin-nav-btn ${tab==='youtube'?'active':''}" onclick="App.go('admin','youtube')">▶️ Chaîne YouTube</button>
          <button class="admin-nav-btn ${tab==='site'?'active':''}" onclick="App.go('admin','site')">🎨 Site & Footer</button>
          <button class="admin-nav-btn ${tab==='parametres'?'active':''}" onclick="App.go('admin','parametres')">⚙️ Paramètres</button>
          <button class="admin-nav-btn" onclick="App.adminLogout()" style="color:#C0392B;">🚪 Quitter l'espace admin</button>
        </aside>
        <section class="admin-content">${content}</section>
      </div>
    `;
  },
  /* Écran de connexion administrateur — 100 % côté client via RPC Supabase sécurisée (sans email ni Supabase Auth) */
  renderAdminLogin(){
    const appEl = document.getElementById('app');
    const configured = this.isDirectSupabaseReady();
    appEl.innerHTML = `
      <div class="admin-login-wrap">
        <div class="admin-login">
          <div class="admin-login-ico">🛡️</div>
          <h2>Espace Administrateur</h2>
          <p class="admin-login-sub">Accès restreint et surveillé.<br>Vérification sécurisée via Supabase RPC.</p>
          <div class="form-row">
            <label>Identifiant</label>
            <input type="text" id="admLogin" placeholder="Identifiant administrateur" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" onkeydown="if(event.key==='Enter')App.adminLogin()">
          </div>
          <div class="form-row">
            <label>Mot de passe</label>
            <div class="adm-pass-wrap">
              <input type="password" id="admPass" autocomplete="current-password" onkeydown="if(event.key==='Enter')App.adminLogin()">
              <button type="button" class="adm-eye" onclick="App.toggleAdmPass('admPass')" aria-label="Afficher ou masquer le mot de passe">👁️</button>
            </div>
          </div>
          <div id="admLoginErr" class="adm-err" style="display:${configured?'none':'block'};">${configured?'':"Supabase n'est pas encore configuré (variables VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY manquantes)."}</div>
          <button class="btn-primary" id="admLoginBtn" style="width:100%;margin-top:4px;" onclick="App.adminLogin()">🔐 Accéder au tableau de bord</button>
          <p class="admin-login-note">🔒 Vérification bcrypt côté serveur Supabase · 5 tentatives max · session en mémoire (8 h)</p>
        </div>
      </div>`;
    if(this.state.adminToken){
      this.adminCheckStatus().then(status=>{
        if(!(location.hash.replace('#','')||'').startsWith('admin')) return;
        if(status && status.ok){
          this.renderAdmin(this.state.adminTab||'overview');
        }
      });
    }
  },
  toggleAdmPass(id){
    const inp = document.getElementById(id || 'admPass');
    if(!inp) return;
    inp.type = inp.type==='password' ? 'text' : 'password';
  },
  async adminCheckStatus(){
    const token = this.state.adminToken;
    if(!token || !this.isDirectSupabaseReady()){
      this.state.adminAuthed = false;
      if(!token) this.state.adminToken = null;
      return { ok:false, configured:this.isDirectSupabaseReady(), setupRequired:false };
    }
    try{
      const res = await this.sbRpc('admin_verify_session', { p_token: token });
      const ok = Boolean(res.ok && res.data && res.data.ok);
      this.state.adminAuthed = ok;
      if(!ok){
        this.state.adminToken = null;
      } else {
        this.state.supabaseEnabled = true;
      }
      return { ok, configured:true, setupRequired:false, admin: ok ? res.data.admin : null };
    }catch(e){
      this.state.adminAuthed = false;
      return { ok:false, configured:true, setupRequired:false };
    }
  },
  async adminVerifyToken(){
    if(!this.state.adminToken){ this.state.adminAuthed = false; return false; }
    const d = await this.adminCheckStatus();
    return !!(d && d.ok);
  },
  async adminLogin(){
    const loginEl = document.getElementById('admLogin');
    const passEl = document.getElementById('admPass');
    const err = document.getElementById('admLoginErr');
    const btn = document.getElementById('admLoginBtn');
    if(!loginEl || !passEl || !err || !btn) return;
    const rawLogin = loginEl.value.trim();
    const password = passEl.value;
    if(!rawLogin || !password){
      err.textContent = 'Veuillez saisir votre identifiant et votre mot de passe.';
      err.style.display = 'block';
      return;
    }
    if(!this.isDirectSupabaseReady()){
      err.textContent = "⚠️ Supabase n'est pas configuré. Définissez VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY dans vos variables Netlify puis relancez le déploiement.";
      err.style.display = 'block';
      return;
    }
    const now = Date.now();
    const attempts = this.state.adminAttempts || (this.state.adminAttempts = { count:0, lockedUntil:0 });
    if(attempts.lockedUntil > now){
      const min = Math.max(1, Math.ceil((attempts.lockedUntil - now)/60000));
      err.textContent = '⛔ Trop de tentatives échouées. Accès temporairement verrouillé. Réessayez dans ' + min + ' min.';
      err.style.display = 'block';
      return;
    }
    btn.disabled = true;
    btn.textContent = '⏳ Vérification Supabase…';
    err.style.display = 'none';
    try{
      const rpcRes = await this.sbRpc('admin_login', {
        p_login: rawLogin,
        p_password: password
      });
      if(!rpcRes.ok){
        const code = rpcRes.data?.code || '';
        if(rpcRes.status === 404 || code === 'PGRST202'){
          err.textContent = "⚠️ La fonction RPC admin_login n'existe pas encore dans Supabase. Exécutez le script SQL fourni dans Supabase > SQL Editor.";
        } else {
          err.textContent = "⚠️ Erreur lors de la vérification Supabase (" + (rpcRes.data?.message || ('HTTP ' + rpcRes.status)) + ").";
        }
        err.style.display = 'block';
        btn.disabled = false;
        btn.textContent = '🔐 Accéder au tableau de bord';
        return;
      }
      const d = rpcRes.data;
      if(!d || !d.ok || !d.token){
        if(d && d.error === 'locked'){
          const until = d.locked_until ? new Date(d.locked_until).getTime() : (now + this.ADMIN_LOCK_MS);
          const min = Math.max(1, Math.ceil((until - now)/60000));
          attempts.lockedUntil = until;
          err.textContent = '⛔ Trop de tentatives échouées. Accès temporairement verrouillé. Réessayez dans ' + min + ' min.';
        } else {
          attempts.count += 1;
          const left = typeof d?.remaining === 'number'
            ? d.remaining
            : Math.max(0, this.ADMIN_MAX_ATTEMPTS - attempts.count);
          if(attempts.count >= this.ADMIN_MAX_ATTEMPTS || left <= 0){
            attempts.count = 0;
            attempts.lockedUntil = now + this.ADMIN_LOCK_MS;
            err.textContent = '⛔ Trop de tentatives échouées. Accès temporairement verrouillé. Réessayez dans 15 min.';
          } else {
            err.textContent = '⛔ Identifiants incorrects. Tentatives restantes avant verrouillage : ' + left + '.';
          }
        }
        err.style.display = 'block';
        btn.disabled = false;
        btn.textContent = '🔐 Accéder au tableau de bord';
        return;
      }

      attempts.count = 0;
      attempts.lockedUntil = 0;
      this.state.supabaseEnabled = true;
      this.state.adminToken = d.token;
      this.state.adminAuthed = true;
      this.state.adminTab = 'overview';
      this.toast('✅ Accès administrateur accordé');
      passEl.value = '';
      await this.loadAdminOverview();
      this.renderAdmin('overview');
      return;
    }catch(e){
      err.textContent = '⚠️ Impossible de joindre Supabase. Vérifiez votre connexion internet et la configuration VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY.';
      err.style.display = 'block';
    }
    btn.disabled = false;
    btn.textContent = '🔐 Accéder au tableau de bord';
  },
  async adminLogout(){
    const token = this.state.adminToken;
    if(token && this.isDirectSupabaseReady()){
      try{ await this.sbRpc('admin_logout', { p_token: token }); }catch(e){ /* silencieux */ }
    }
    this.state.adminToken = null;
    this.state.adminAuthed = false;
    this.toast('🛡️ Session administrateur fermée');
    this.renderAdmin();
  },
  adsManagementHTML(adsList){
    const filter = this.state.adminAdFilter || 'all';
    const counts = {
      all: adsList.length,
      En_attente: adsList.filter(a=>a.status==='En_attente').length,
      Validee: adsList.filter(a=>this.isPublicAd(a)).length,
      Archivee: adsList.filter(a=>this.isAdExpired(a)).length,
      Refusee: adsList.filter(a=>a.status==='Refusee').length
    };
    const ads = [...adsList].sort((a,b)=>b.createdAt-a.createdAt).filter(a=>{
      if(filter==='all') return true;
      if(filter==='Archivee') return this.isAdExpired(a);
      if(filter==='Validee') return this.isPublicAd(a);
      return a.status===filter;
    });
    const admErr = this.state.adminAdsError;
    const admErrHtml = admErr ? `
      <div id="adminAdsError" role="alert" style="background:#FEF2F2;border:1.5px solid #DC2626;color:#991B1B;border-radius:10px;padding:12px 14px;margin:0 0 12px;font-size:13px;line-height:1.45;word-break:break-word;">
        <div style="font-weight:800;margin-bottom:4px;">${this.escapeHtml(admErr.title || '⛔ Échec de la mise à jour Supabase')}</div>
        ${admErr.detail ? `<div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;background:#FEE2E2;border-radius:6px;padding:8px 10px;margin:6px 0;white-space:pre-wrap;color:#7F1D1D;">${this.escapeHtml(admErr.detail)}</div>` : ''}
        ${admErr.tip ? `<div style="font-size:12.5px;color:#7F1D1D;margin-top:4px;">${this.escapeHtml(admErr.tip)}</div>` : ''}
      </div>
    ` : `<div id="adminAdsError" role="alert" style="display:none;background:#FEF2F2;border:1.5px solid #DC2626;color:#991B1B;border-radius:10px;padding:12px 14px;margin:0 0 12px;font-size:13px;line-height:1.45;word-break:break-word;"></div>`;
    return `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:10px;">
        <h3 style="margin:0;">Gestion des annonces (${counts.all})</h3>
        ${this.isDirectSupabaseReady() ? `<button class="btn-secondary" id="btnRefreshAdminAds" onclick="App.refreshAdminAds(true)" style="padding:7px 12px;font-size:12.5px;">🔄 Actualiser depuis Supabase</button>` : ''}
      </div>
      ${admErrHtml}
      <div class="adm-filter-row">
        <button class="adm-filter ${filter==='all'?'active':''}" onclick="App.setAdFilter('all')">Toutes (${counts.all})</button>
        <button class="adm-filter ${filter==='En_attente'?'active':''}" onclick="App.setAdFilter('En_attente')">⏳ En attente (${counts.En_attente})</button>
        <button class="adm-filter ${filter==='Validee'?'active':''}" onclick="App.setAdFilter('Validee')">✅ En ligne (${counts.Validee})</button>
        <button class="adm-filter ${filter==='Archivee'?'active':''}" onclick="App.setAdFilter('Archivee')">📦 Archivées +60j (${counts.Archivee})</button>
        <button class="adm-filter ${filter==='Refusee'?'active':''}" onclick="App.setAdFilter('Refusee')">❌ Refusées (${counts.Refusee})</button>
      </div>
      ${ads.length ? `
      <table class="mod-table">
        <thead><tr><th>Photo</th><th>Titre</th><th>Vendeur</th><th>Statut</th><th>Badges</th><th>Actions</th></tr></thead>
        <tbody>
          ${ads.map(ad=>{
            const seller = this.userById(ad.sellerId);
            const thumb = (ad.photos && ad.photos[0]) ? ad.photos[0] : ph(ad.title || 'Annonce', '120');
            const expired = this.isAdExpired(ad);
            const pillClass = expired ? 'Archivee' : ad.status;
            const pillText = expired ? '📦 Archivée (+60j)' : this.statusLabel(ad.status);
            return `<tr>
              <td><img src="${thumb}"></td>
              <td>${this.escapeHtml(ad.title)}<br><span style="color:var(--text-muted);font-size:11.5px;">${this.formatAdPrice(ad)} · 📍 ${this.escapeHtml(ad.ville||ad.region)}</span></td>
              <td>${seller?this.escapeHtml(seller.name):'—'}</td>
              <td><span class="status-pill ${pillClass}">${pillText}</span></td>
              <td>${(ad.badges||[]).map(b=>`<span class="badge ${b}" style="position:static;display:inline-block;margin:1px;">${b}</span>`).join('') || '—'}</td>
              <td><div class="mod-actions">
                <button onclick="App.go('ad','${ad.id}')">Voir</button>
                ${expired ? `<button class="approve" onclick="App.renewAd('${ad.id}', true)">🔄 Renouveler</button>` : ''}
                ${ad.status!=='Validee'?`<button class="approve" onclick="App.moderateAd('${ad.id}','Validee',null,this)">Approuver</button>`:''}
                ${ad.status!=='Refusee'?`<button class="reject" onclick="App.promptRefuse('${ad.id}',this)">Refuser</button>`:''}
                <button class="badge-btn" onclick="App.toggleAdBadge('${ad.id}','premium')">Premium</button>
                <button class="badge-btn" onclick="App.toggleAdBadge('${ad.id}','urgent')">Urgent</button>
                <button class="reject" onclick="App.adminDeleteAd('${ad.id}')">Supprimer</button>
              </div></td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>` : `<p style="color:var(--text-muted);font-size:13.5px;">Aucune annonce dans ce filtre.</p>`}
    `;
  },
  setAdFilter(f){
    this.clearAdminAdsError();
    this.state.adminAdFilter = f;
    this.renderAdmin('annonces');
  },
  setAdminAdsError(title, detail, tip){
    this.state.adminAdsError = { title: title || '⛔ Échec de la mise à jour Supabase', detail: detail || '', tip: tip || '' };
    const box = document.getElementById('adminAdsError');
    if(!box) return;
    box.style.display = 'block';
    box.innerHTML = `
      <div style="font-weight:800;margin-bottom:4px;">${this.escapeHtml(this.state.adminAdsError.title)}</div>
      ${this.state.adminAdsError.detail ? `<div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;background:#FEE2E2;border-radius:6px;padding:8px 10px;margin:6px 0;white-space:pre-wrap;color:#7F1D1D;">${this.escapeHtml(this.state.adminAdsError.detail)}</div>` : ''}
      ${this.state.adminAdsError.tip ? `<div style="font-size:12.5px;color:#7F1D1D;margin-top:4px;">${this.escapeHtml(this.state.adminAdsError.tip)}</div>` : ''}
    `;
    try{ box.scrollIntoView({ behavior:'smooth', block:'center' }); }catch(e){}
  },
  clearAdminAdsError(){
    this.state.adminAdsError = null;
    const box = document.getElementById('adminAdsError');
    if(box){
      box.style.display = 'none';
      box.innerHTML = '';
    }
  },
  async adminDeleteAd(adId){
    const ad = this.state.ads.find(a=>a.id===adId);
    if(!ad) return;
    if(!confirm(`Supprimer définitivement l'annonce « ${ad.title} » ? Cette action est irréversible.`)) return;
    if(this.isDirectSupabaseReady()){
      if(!this.state.adminToken){
        this.state.adminAuthed = false;
        this.toast('Session expirée — reconnectez-vous à votre espace admin.');
        this.renderAdminLogin();
        return;
      }
      try{
        const res = await this.sbRpc('admin_delete_ad', { p_token: this.state.adminToken, p_ad_id: adId });
        if(!res.ok || !res.data?.ok){
          if(!this.handleAdminRpcUnauthorized(res)) this.adminRpcErrorToast(res, 'Suppression impossible dans Supabase');
          return;
        }
        this._publicAdsFetchedAt = 0;
      }catch(e){ this.toast('Erreur réseau — réessayez.'); return; }
    }
    this.state.ads = this.state.ads.filter(a=>a.id!==adId);
    this.state.favorites.delete(adId);
    this.toast('🗑️ Annonce supprimée définitivement.');
    this.renderAdmin('annonces');
  },
  statsManagementHTML(ads, users){
    const validees = ads.filter(a=>this.isPublicAd(a));
    const archiveesCount = ads.filter(a=>this.isAdExpired(a)).length;
    const vuesTotal = ads.reduce((s,a)=>s+(a.views||0),0);
    const prixMoyen = validees.length ? Math.round(validees.reduce((s,a)=>s+a.price,0)/validees.length) : 0;
    const premiumCount = ads.filter(a=>a.badges.includes('premium')).length;
    const urgentCount = ads.filter(a=>a.badges.includes('urgent')).length;
    const topAds = [...ads].sort((a,b)=>(b.views||0)-(a.views||0)).slice(0,5);
    const regions = [...new Set(ads.map(a=>a.region))].map(r=>({r, count: ads.filter(a=>a.region===r).length})).sort((a,b)=>b.count-a.count);
    const maxRegion = Math.max(1,...regions.map(x=>x.count));
    const statusRows = [
      {s:'Validee', l:'✅ En ligne', count: validees.length},
      {s:'Archivee', l:'📦 Archivées +60j', count: archiveesCount},
      {s:'En_attente', l:'⏳ En attente', count: ads.filter(a=>a.status==='En_attente').length},
      {s:'Refusee', l:'❌ Refusées', count: ads.filter(a=>a.status==='Refusee').length}
    ];
    const maxStatus = Math.max(1,...statusRows.map(x=>x.count));
    const pros = users.filter(u=>u.type==='pro').length;
    const parts = users.filter(u=>u.type==='particulier').length;
    return `
      <div class="mod-stats">
        <div class="mod-stat"><div class="num">${vuesTotal}</div><div class="label">Vues cumulées</div></div>
        <div class="mod-stat"><div class="num">${this.fmtPrice(prixMoyen)}</div><div class="label">Prix moyen (validées)</div></div>
        <div class="mod-stat"><div class="num">${premiumCount}</div><div class="label">Annonces Premium</div></div>
        <div class="mod-stat"><div class="num">${urgentCount}</div><div class="label">Annonces Urgentes</div></div>
      </div>
      <h3 style="margin-top:26px;">Répartition par statut</h3>
      <div class="admin-bars">
        ${statusRows.map(x=>`<div class="admin-bar-row">
          <span class="admin-bar-label">${x.l}</span>
          <div class="admin-bar-track"><div class="admin-bar-fill ${x.s==='Refusee'?'bar-red':(x.s==='En_attente'?'bar-orange':'')}" style="width:${(x.count/maxStatus*100)}%;"></div></div>
          <span class="admin-bar-count">${x.count}</span>
        </div>`).join('')}
      </div>
      <h3 style="margin-top:26px;">Annonces par région</h3>
      <div class="admin-bars">
        ${regions.map(x=>`<div class="admin-bar-row">
          <span class="admin-bar-label">📍 ${this.escapeHtml(x.r)}</span>
          <div class="admin-bar-track"><div class="admin-bar-fill" style="width:${(x.count/maxRegion*100)}%;"></div></div>
          <span class="admin-bar-count">${x.count}</span>
        </div>`).join('')}
      </div>
      <h3 style="margin-top:26px;">Top 5 des annonces les plus vues</h3>
      <table class="mod-table">
        <thead><tr><th>Annonce</th><th>Vendeur</th><th>Prix</th><th>Vues</th></tr></thead>
        <tbody>
          ${topAds.map((a,i)=>`<tr>
            <td>${i<3?['🥇','🥈','🥉'][i]:(i+1)+'.'} ${this.escapeHtml(a.title)}</td>
            <td>${this.escapeHtml(this.userById(a.sellerId)?.name||'—')}</td>
            <td>${this.formatAdPrice(a)}</td>
            <td><b>${a.views||0}</b> 👁️</td>
          </tr>`).join('')}
        </tbody>
      </table>
      <h3 style="margin-top:26px;">Communauté</h3>
      <div class="mod-stats">
        <div class="mod-stat"><div class="num">${pros}</div><div class="label">🏪 Boutiques Pro</div></div>
        <div class="mod-stat"><div class="num">${parts}</div><div class="label">👤 Particuliers</div></div>
      </div>
    `;
  },
  messagesManagementHTML(){
    const chats = this.state.chats;
    return `
      <h3 style="margin-top:0;">Conversations de la plateforme (${chats.length})</h3>
      ${chats.length ? `
      <table class="mod-table">
        <thead><tr><th>Annonce</th><th>Avec</th><th>Messages</th><th>Dernier message</th><th>Actions</th></tr></thead>
        <tbody>
          ${chats.map(c=>{
            const last = c.messages[c.messages.length-1];
            return `<tr>
              <td>${this.escapeHtml(c.adTitle)}</td>
              <td>${this.escapeHtml(c.withName)}</td>
              <td>${c.messages.length}</td>
              <td style="max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${this.escapeHtml(last?last.text:'—')}</td>
              <td><div class="mod-actions"><button onclick="App.viewChatAdmin('${c.id}')">Voir la conversation</button></div></td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>` : `<p style="color:var(--text-muted);font-size:13.5px;">Aucune conversation sur la plateforme pour le moment.</p>`}
    `;
  },
  viewChatAdmin(chatId){
    const c = this.state.chats.find(x=>x.id===chatId);
    if(!c) return;
    this.openModal(`
      <button class="modal-close" onclick="App.closeModal()">✕</button>
      <h3>Conversation — ${this.escapeHtml(c.adTitle)}</h3>
      <p class="sub">Avec ${this.escapeHtml(c.withName)} · lecture seule (vue administrateur)</p>
      <div class="chat-messages" style="max-height:340px;overflow-y:auto;border:1px solid var(--border);border-radius:10px;background:var(--bg);">
        ${c.messages.map(m=>`<div class="msg ${m.from==='me'?'me':'them'}">${this.escapeHtml(m.text)}</div>`).join('')}
      </div>
    `);
  },
  reportsManagementHTML(reports){
    return `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
        <h3 style="margin:0;">Signalements à traiter (${reports.length})</h3>
        <button class="btn-secondary" style="font-size:12.5px;padding:6px 12px;" onclick="App._adReportsLoadedAt=0;App.renderAdmin('signalements');">🔄 Actualiser</button>
      </div>
      ${reports.length ? reports.map(r=>{
        const ad = this.state.ads.find(a=>a.id===r.adId);
        const comment = r.details || r.message || '';
        const safeAdId = this.escapeHtml(r.adId || '');
        const safeRepId = this.escapeHtml(r.id || '');
        return `<div class="report-item">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <div>
              <b>${ad ? `<a style="color:var(--secondary);cursor:pointer;text-decoration:underline;" onclick="App.go('ad','${safeAdId}')">${this.escapeHtml(ad.title)}</a>` : `(annonce #${safeAdId || 'supprimée'})`}</b>
              <span style="display:inline-block;margin-left:6px;padding:2px 8px;border-radius:999px;background:#FEE2E2;color:#991B1B;font-size:11.5px;font-weight:700;">🚩 ${this.escapeHtml(r.reason || 'Autre')}</span>
            </div>
            <span style="font-size:11.5px;color:var(--text-muted);">${r.createdAt ? this.timeAgo(r.createdAt) : ''}</span>
          </div>
          ${comment ? `<p style="margin:6px 0 4px;color:var(--text);font-size:13px;">${this.escapeHtml(comment)}</p>` : ''}
          <div class="mod-actions" style="margin-top:8px;">
            ${r.adId ? `<button onclick="App.go('ad','${safeAdId}')">👁️ Voir l'annonce</button>` : ''}
            ${ad ? `<button class="reject" onclick="App.adminDeleteReportedAd('${safeAdId}','${safeRepId}')">🗑️ Supprimer l'annonce</button>` : ''}
            <button class="approve" onclick="App.resolveReport('${safeRepId}')">Ignorer le signalement</button>
          </div>
        </div>`;
      }).join('') : `<p style="color:var(--text-muted);font-size:13.5px;">Aucun signalement en attente. ✅</p>`}
    `;
  },
  async adminDeleteReportedAd(adId, reportId){
    await this.adminDeleteAd(adId);
    const stillExists = this.state.ads.some(a => a.id === adId);
    if(!stillExists && reportId){
      await this.resolveReport(reportId, true);
    }
  },
  async saveAdminSiteParams(){
    const logoName = (document.getElementById('admSiteName')?.value || 'Airbubess').trim();
    const supportEmail = (document.getElementById('admSupportEmail')?.value || '').trim();
    const allowProSignup = Boolean(document.getElementById('admAllowPro')?.checked);
    const allowEmailLogin = Boolean(document.getElementById('admAllowEmail')?.checked);
    if(!this.state.adminToken){ this.toast('Session expirée — reconnectez-vous à votre espace admin.'); return; }
    this.clearAdminConfigError();
    if(this.isDirectSupabaseReady()){
      try{
        const payload = this.sbSerializeSiteSettings({
          logo_name: logoName.slice(0, 60),
          support_email: supportEmail.slice(0, 120),
          allow_pro_signup: allowProSignup,
          allow_email_login: allowEmailLogin
        });
        const { ok, res, row } = await this.sbSaveAppConfig('site_settings', payload);
        if(ok && row.value){
          this.sbApplySiteSettingsRow(row.value);
          this.toast('Paramètres enregistrés dans Supabase ✅');
          return;
        }
        if(!this.handleAdminRpcUnauthorized(res)){
          this.setAdminConfigError("⛔ Échec de l'enregistrement des paramètres", this.formatAdminConfigErrorDetail(res), this.adminConfigFailureTip(res));
          this.adminRpcErrorToast(res, "Échec de l'enregistrement des paramètres");
        }
        return;
      }catch(e){
        this.setAdminConfigError("⛔ Erreur réseau Supabase", String(e?.message || e), "Vérifiez votre connexion internet et réessayez.");
        this.toast('Erreur réseau — réessayez.');
        return;
      }
    }
    this.toast("Supabase n'est pas configuré.");
  },
  async moderateAd(adId, status, reason, btnEl){
    const idx = this.state.ads.findIndex(a=>a.id===adId);
    if(idx === -1) return;
    const ad = this.state.ads[idx];
    if(this.isDirectSupabaseReady() && !this.state.adminToken){
      this.state.adminAuthed = false;
      this.toast('Session expirée — reconnectez-vous à votre espace admin.');
      this.renderAdminLogin();
      return;
    }
    this.clearAdminAdsError();
    const prevText = btnEl ? btnEl.textContent : '';
    if(btnEl){ btnEl.disabled = true; btnEl.textContent = '⏳...'; }
    const restoreBtn = ()=>{
      if(btnEl){ btnEl.disabled = false; btnEl.textContent = prevText; }
    };
    const nextReason = status==='Refusee' ? (reason || 'Non conforme aux règles de publication.') : null;
    if(this.isDirectSupabaseReady()){
      try{
        const res = await this.sbRpc('admin_update_ad', {
          p_token: this.state.adminToken,
          p_ad_id: adId,
          p_payload: { status, refusal_reason: nextReason }
        });
        if(!res.ok || !res.data || res.data.ok !== true){
          restoreBtn();
          if(!this.handleAdminRpcUnauthorized(res)){
            const detail = this.formatSupabaseError(res, "Réponse invalide de la fonction RPC admin_update_ad.");
            const code = String(res.data?.code || res.data?.error || '');
            let tip = "Exécutez le script SQL de correction de la contrainte status et de la fonction admin_update_ad dans Supabase SQL Editor.";
            if(code === 'PGRST202' || res.status === 404){
              tip = "La fonction RPC admin_update_ad est introuvable dans Supabase. Exécutez le script SQL fourni.";
            } else if(code === '23514'){
              tip = "La contrainte CHECK de la colonne status dans la table ads a rejeté la valeur « " + status + " ». Exécutez le script SQL pour la corriger.";
            } else if(code === 'status_not_updated'){
              tip = "Un trigger BEFORE UPDATE sur public.ads empêche la modification du statut. Exécutez le script SQL pour mettre à jour protect_ad_moderation et admin_update_ad.";
            }
            this.setAdminAdsError("⛔ Échec de la modification du statut dans Supabase", detail, tip);
            this.toast("⛔ La mise à jour a échoué dans Supabase.");
          }
          return;
        }
        // Vérification stricte : Supabase DOIT renvoyer la ligne mise à jour avec le bon statut
        const updatedRow = res.data.ad;
        if(!updatedRow || typeof updatedRow !== 'object'){
          restoreBtn();
          this.setAdminAdsError(
            "⛔ Confirmation manquante de Supabase",
            "admin_update_ad a répondu { ok: true } sans retourner l'annonce mise à jour (champ \"ad\" absent).",
            "Mettez à jour la fonction admin_update_ad dans Supabase SQL Editor pour qu'elle retourne l'objet \"ad\"."
          );
          this.toast("⛔ Confirmation Supabase manquante — statut non modifié.");
          return;
        }
        const mapped = this.sbMapAd(updatedRow);
        this.state.ads[idx] = mapped;
        if(mapped.status !== status){
          restoreBtn();
          this.setAdminAdsError(
            "⛔ Le statut n'a pas changé dans Supabase",
            `Statut demandé : ${status}\nStatut réellement renvoyé par Supabase : ${mapped.status}\nID annonce : ${adId}`,
            "Un trigger SQL (ex. ancienne version de protect_ad_moderation) ou la fonction admin_update_ad a ignoré la modification. Exécutez le script SQL de correction."
          );
          this.toast(`⛔ Statut bloqué à « ${this.statusLabel(mapped.status)} » dans Supabase.`);
          this.renderAdmin(this.state.adminTab || 'annonces');
          return;
        }
        this._publicAdsFetchedAt = 0;
        this._adminOverviewFetchedAt = 0;
      }catch(e){
        restoreBtn();
        const errMsg = (e && e.message) ? e.message : String(e || 'Erreur réseau');
        this.setAdminAdsError("⛔ Erreur réseau Supabase", errMsg, "Vérifiez votre connexion internet et réessayez.");
        this.toast('⚠️ Erreur réseau Supabase — réessayez.');
        return;
      }
    } else {
      ad.status = status;
      if(status==='Refusee') ad.refusalReason = nextReason;
      else delete ad.refusalReason;
    }
    if(status==='Validee') this.checkSearchAlerts(true);
    const msg = status==='Validee'
      ? '✅ Annonce approuvée et publiée en ligne.'
      : (status==='Refusee' ? '❌ Annonce refusée.' : `Annonce ${this.statusLabel(status).toLowerCase()}.`);
    this.toast(msg);
    this.renderAdmin(this.state.adminTab || 'annonces');
  },
  promptRefuse(adId, btnEl){
    const reason = prompt("Motif du refus (visible par le vendeur) :", "Photos insuffisantes ou informations incomplètes.");
    if(reason===null) return;
    this.moderateAd(adId, 'Refusee', reason, btnEl);
  },
  async toggleAdBadge(adId, badge){
    const ad = this.state.ads.find(a=>a.id===adId);
    if(!ad) return;
    if(this.isDirectSupabaseReady() && !this.state.adminToken){
      this.state.adminAuthed = false;
      this.toast('Session expirée — reconnectez-vous à votre espace admin.');
      this.renderAdminLogin();
      return;
    }
    const nextBadges = [...ad.badges];
    const idx = nextBadges.indexOf(badge);
    if(idx>-1) nextBadges.splice(idx,1); else nextBadges.push(badge);
    if(this.isDirectSupabaseReady()){
      try{
        const res = await this.sbRpc('admin_update_ad', {
          p_token: this.state.adminToken,
          p_ad_id: adId,
          p_payload: { badges: nextBadges }
        });
        if(!res.ok || !res.data?.ok){
          if(!this.handleAdminRpcUnauthorized(res)) this.adminRpcErrorToast(res, 'Action impossible sur les badges');
          return;
        }
        this._publicAdsFetchedAt = 0;
      }catch(e){ this.toast('Erreur réseau — réessayez.'); return; }
    }
    ad.badges = nextBadges;
    this.renderAdmin(this.state.adminTab || 'annonces');
  },
  async resolveReport(reportId, silent = false){
    const r = this.state.reports.find(x=>String(x.id)===String(reportId));
    if(this.isDirectSupabaseReady()){
      if(!this.state.adminToken){
        this.state.adminAuthed = false;
        this.toast('Session expirée — reconnectez-vous à votre espace admin.');
        this.renderAdminLogin();
        return;
      }
      try{
        if(r && r.source === 'ad_reports'){
          const rpcRes = await this.sbRpc('admin_resolve_ad_report', {
            p_token: this.state.adminToken,
            p_report_id: reportId,
            p_resolved: true
          });
          if(!rpcRes.ok || !rpcRes.data?.ok){
            const delRes = await this.sbRestFetch('/ad_reports?id=eq.' + encodeURIComponent(reportId), { method:'DELETE' }, Boolean(this.state.userToken));
            if(!delRes.ok && !silent){
              if(!this.handleAdminRpcUnauthorized(rpcRes)) this.adminRpcErrorToast(rpcRes, 'Traitement du signalement impossible');
              return;
            }
          }
        } else {
          const res = await this.sbRpc('admin_resolve_report', {
            p_token: this.state.adminToken,
            p_report_id: reportId,
            p_resolved: true
          });
          if(!res.ok || !res.data?.ok){
            if(!silent){
              if(!this.handleAdminRpcUnauthorized(res)) this.adminRpcErrorToast(res, 'Traitement du signalement impossible');
              return;
            }
          }
        }
      }catch(e){
        if(!silent){ this.toast('Erreur réseau — réessayez.'); return; }
      }
    }
    if(r) r.resolved = true;
    if(!silent) this.toast('Signalement ignoré.');
    this.renderAdmin(this.state.adminTab || 'signalements');
  },
  async toggleUserBlock(userId){
    const u = this.userById(userId);
    if(!u || u.role==='admin') return;
    if(this.isDirectSupabaseReady() && !this.state.adminToken){
      this.state.adminAuthed = false;
      this.toast('Session expirée — reconnectez-vous à votre espace admin.');
      this.renderAdminLogin();
      return;
    }
    const nextBlocked = !u.blocked;
    if(this.isDirectSupabaseReady()){
      try{
        const res = await this.sbRpc('admin_update_user', {
          p_token: this.state.adminToken,
          p_user_id: userId,
          p_payload: { blocked: nextBlocked }
        });
        if(!res.ok || !res.data?.ok){
          if(!this.handleAdminRpcUnauthorized(res)) this.adminRpcErrorToast(res, 'Action impossible sur l’utilisateur');
          return;
        }
      }catch(e){ this.toast('Erreur réseau — réessayez.'); return; }
    }
    u.blocked = nextBlocked;
    this.toast(u.blocked ? `${u.name} a été bloqué.` : `${u.name} a été débloqué.`);
    this.renderAdmin('utilisateurs');
  },
  async toggleUserType(userId){
    const u = this.userById(userId);
    if(!u || u.role==='admin') return;
    if(this.isDirectSupabaseReady() && !this.state.adminToken){
      this.state.adminAuthed = false;
      this.toast('Session expirée — reconnectez-vous à votre espace admin.');
      this.renderAdminLogin();
      return;
    }
    const nextType = u.type==='pro' ? 'particulier' : 'pro';
    if(this.isDirectSupabaseReady()){
      try{
        const res = await this.sbRpc('admin_update_user', {
          p_token: this.state.adminToken,
          p_user_id: userId,
          p_payload: { type: nextType }
        });
        if(!res.ok || !res.data?.ok){
          if(!this.handleAdminRpcUnauthorized(res)) this.adminRpcErrorToast(res, 'Action impossible sur l’utilisateur');
          return;
        }
      }catch(e){ this.toast('Erreur réseau — réessayez.'); return; }
    }
    u.type = nextType;
    this.toast(`Le compte de ${u.name} est maintenant ${u.type==='pro'?'une Boutique Pro':'un compte particulier'}.`);
    this.renderAdmin('utilisateurs');
  },
  async deleteUser(userId){
    const u = this.userById(userId);
    if(!u || u.role==='admin') return;
    if(!confirm(`Supprimer définitivement le compte de ${u.name} ?`)) return;
    if(this.isDirectSupabaseReady()){
      if(!this.state.adminToken){
        this.state.adminAuthed = false;
        this.toast('Session expirée — reconnectez-vous à votre espace admin.');
        this.renderAdminLogin();
        return;
      }
      try{
        const res = await this.sbRpc('admin_delete_user', {
          p_token: this.state.adminToken,
          p_user_id: userId
        });
        if(!res.ok || !res.data?.ok){
          if(!this.handleAdminRpcUnauthorized(res)) this.adminRpcErrorToast(res, 'Suppression du compte impossible');
          return;
        }
        this._publicAdsFetchedAt = 0;
      }catch(e){ this.toast('Erreur réseau — réessayez.'); return; }
    }
    this.state.users = this.state.users.filter(x=>x.id!==userId);
    this.state.ads = this.state.ads.filter(a=>a.sellerId!==userId);
    this.toast('Compte supprimé.');
    this.renderAdmin('utilisateurs');
  },

  /* ---------- ADMIN : BANNIÈRES & PARTENAIRES (publicité) ---------- */
  adminHeaders(){
    const token = this.state.adminToken;
    return token ? { 'Content-Type':'application/json', 'Authorization':'Bearer '+token } : null;
  },

  async loadAdminPubBanners(force = true){
    if(!this.isDirectSupabaseReady() || !this.state.adminToken) return;
    if(this.state.pubBannerAdminLoading && !force) return;
    this.state.pubBannerAdminLoading = true;
    this.state.pubBannerAdminError = null;
    try{
      const res = await this.sbRpc('admin_list_pub_banners', { p_token: this.state.adminToken });
      if(res.ok && res.data && res.data.ok === true && Array.isArray(res.data.banners)){
        this.state.pubBannerAdminList = res.data.banners.map(b=>this.sbMapPubBanner(b)).filter(Boolean);
        this.state.pubBannerAdminError = null;
      } else {
        if(!this.handleAdminRpcUnauthorized(res)){
          this.state.pubBannerAdminList = [];
          this.state.pubBannerAdminError = "Table/RPC bannières introuvable : exécutez le script SQL « supabase/banners_pub.sql » dans Supabase SQL Editor (" + this.formatAdminConfigErrorDetail(res) + ").";
        }
      }
    }catch(e){
      this.state.pubBannerAdminList = [];
      this.state.pubBannerAdminError = "Impossible de contacter Supabase pour charger les bannières publicitaires.";
    } finally {
      this.state.pubBannerAdminLoading = false;
      if(this.state.adminAuthed && this.state.adminTab === 'bannieres'){
        this.renderAdmin('bannieres');
      }
    }
  },
  async uploadBannerImageToStorage(file){
    const cfg = this.getSupabaseConfig();
    if(!cfg.supabaseUrl || !cfg.supabaseAnonKey || !file){
      return { url: null, usedFallback: true, reason: 'supabase_not_configured' };
    }
    const extRaw = (file.name && file.name.includes('.')) ? file.name.split('.').pop().toLowerCase() : 'jpg';
    const ext = ['jpg','jpeg','png','webp','gif'].includes(extRaw) ? extRaw : 'jpg';
    const safeName = `banner_${Date.now()}_${Math.random().toString(36).slice(2, 9)}.${ext}`;
    try{
      const res = await fetch(`${cfg.supabaseUrl}/storage/v1/object/banners/${safeName}`, {
        method: 'POST',
        headers: {
          'apikey': cfg.supabaseAnonKey,
          'Authorization': 'Bearer ' + (this.state.userToken || cfg.supabaseAnonKey),
          'Content-Type': file.type || 'image/jpeg',
          'x-upsert': 'true'
        },
        body: file
      });
      if(res.ok){
        return {
          url: `${cfg.supabaseUrl}/storage/v1/object/public/banners/${safeName}`,
          usedFallback: false
        };
      }
      const errText = await res.text().catch(()=>'');
      const compressed = await this.compressImageFile(file, 1080, 0.78);
      return { url: compressed, usedFallback: true, reason: `HTTP ${res.status} ${errText.slice(0, 120)}` };
    }catch(e){
      const compressed = await this.compressImageFile(file, 1080, 0.78);
      return { url: compressed, usedFallback: true, reason: e && e.message ? e.message : 'network_error' };
    }
  },
  pubBannerSaveDraft(){
    const t = document.getElementById('pubBnTitle');
    const p = document.getElementById('pubBnPosition');
    const l = document.getElementById('pubBnLink');
    const e = document.getElementById('pubBnExpires');
    const a = document.getElementById('pubBnActive');
    this.state.pubBannerFormDraft = {
      title: t ? t.value : (this.state.pubBannerFormDraft?.title || ''),
      position: p ? p.value : (this.state.pubBannerFormDraft?.position || 'center'),
      linkUrl: l ? l.value : (this.state.pubBannerFormDraft?.linkUrl || ''),
      expiresAt: e ? e.value : (this.state.pubBannerFormDraft?.expiresAt || ''),
      isActive: a ? a.checked : (this.state.pubBannerFormDraft?.isActive !== false)
    };
  },
  pubBannerPickFile(input){
    this.pubBannerSaveDraft();
    const file = input && input.files && input.files[0];
    if(!file) return;
    if(!file.type.startsWith('image/')){
      this.toast('Veuillez sélectionner un fichier image (JPG, PNG, WebP ou GIF).');
      input.value = '';
      return;
    }
    if(file.size > 5 * 1024 * 1024){
      this.toast("L'image ne doit pas dépasser 5 Mo.");
      input.value = '';
      return;
    }
    this.state.pubBannerFile = file;
    const reader = new FileReader();
    reader.onload = ev=>{
      this.state.pubBannerPreview = ev.target && ev.target.result ? String(ev.target.result) : null;
      const wrap = document.getElementById('pubBnPreviewWrap');
      if(wrap){
        wrap.innerHTML = `
          <img class="pub-bn-preview-img" src="${this.escapeHtml(this.state.pubBannerPreview||'')}" alt="Aperçu">
          <div class="pub-bn-file-meta">
            <b>${this.escapeHtml(file.name)}</b><br>
            ${(file.size / 1024).toFixed(0)} Ko · Prête à être téléversée dans le bucket <code>banners</code>
            <br><button type="button" class="btn-secondary" style="margin-top:6px;padding:4px 10px;font-size:12px;" onclick="App.pubBannerClearFile()">Retirer l'image</button>
          </div>`;
        wrap.style.display = 'flex';
      }
    };
    reader.readAsDataURL(file);
  },
  pubBannerClearFile(){
    this.pubBannerSaveDraft();
    this.state.pubBannerFile = null;
    this.state.pubBannerPreview = null;
    const inp = document.getElementById('pubBnFile');
    if(inp) inp.value = '';
    const wrap = document.getElementById('pubBnPreviewWrap');
    if(wrap){ wrap.innerHTML = ''; wrap.style.display = 'none'; }
  },
  async pubBannerCreate(){
    if(this.state.pubBannerUploading) return;
    this.pubBannerSaveDraft();
    const d = this.state.pubBannerFormDraft || {};
    const title = String(d.title || '').trim();
    const position = ['left','center','right'].includes(d.position) ? d.position : 'center';
    const linkUrl = String(d.linkUrl || '').trim();
    const expiresAt = String(d.expiresAt || '').trim();
    const isActive = d.isActive !== false;

    if(!title){
      this.toast('Veuillez saisir le nom du partenaire.');
      return;
    }
    if(!this.state.pubBannerFile){
      this.toast("Veuillez sélectionner une image depuis votre ordinateur.");
      return;
    }
    if(linkUrl && !this.sanitizeBannerUrl(linkUrl)){
      this.toast("Lien invalide : commencez par https://, http:// ou mailto:.");
      return;
    }

    this.state.pubBannerUploading = true;
    const btn = document.getElementById('pubBnSubmitBtn');
    if(btn){ btn.disabled = true; btn.textContent = '⏳ Téléversement...'; }

    try{
      const up = await this.uploadBannerImageToStorage(this.state.pubBannerFile);
      if(!up || !up.url){
        this.toast("Impossible de préparer l'image.");
        return;
      }
      const res = await this.sbRpc('admin_create_pub_banner', {
        p_token: this.state.adminToken,
        p_payload: {
          title,
          image_url: up.url,
          link_url: linkUrl,
          position,
          is_active: isActive,
          expires_at: expiresAt || null
        }
      });
      if(res.ok && res.data && res.data.ok === true && Array.isArray(res.data.banners)){
        this.state.pubBannerAdminList = res.data.banners.map(b=>this.sbMapPubBanner(b)).filter(Boolean);
        this.state.pubBannerAdminError = null;
        this.state.pubBannerFile = null;
        this.state.pubBannerPreview = null;
        this.state.pubBannerFormDraft = null;
        await this.loadPubBanners(false);
        this.toast(up.usedFallback
          ? '✅ Bannière ajoutée (image intégrée — pensez à activer le bucket Storage "banners" via supabase/banners_pub.sql).'
          : '✅ Bannière partenaire publiée !');
        this.renderAdmin('bannieres');
      } else {
        if(!this.handleAdminRpcUnauthorized(res)){
          this.state.pubBannerAdminError = "Échec de l'ajout dans Supabase : " + this.formatAdminConfigErrorDetail(res);
          this.renderAdmin('bannieres');
        }
      }
    }finally{
      this.state.pubBannerUploading = false;
    }
  },
  async pubBannerToggle(id, nextActive){
    if(!id) return;
    const res = await this.sbRpc('admin_toggle_pub_banner', {
      p_token: this.state.adminToken,
      p_id: String(id),
      p_is_active: Boolean(nextActive)
    });
    if(res.ok && res.data && res.data.ok === true && Array.isArray(res.data.banners)){
      this.state.pubBannerAdminList = res.data.banners.map(b=>this.sbMapPubBanner(b)).filter(Boolean);
      await this.loadPubBanners(false);
      this.toast(nextActive ? '✅ Bannière activée.' : '⏸ Bannière désactivée.');
      this.renderAdmin('bannieres');
    } else if(!this.handleAdminRpcUnauthorized(res)){
      this.toast('⛔ Action impossible : ' + this.formatAdminConfigErrorDetail(res));
    }
  },
  pubBannerAskDelete(id){
    this.state.pubBannerDeleteConfirm = (this.state.pubBannerDeleteConfirm === id) ? null : id;
    this.renderAdmin('bannieres');
  },
  async pubBannerDelete(id){
    if(!id) return;
    this.state.pubBannerDeleteConfirm = null;
    const res = await this.sbRpc('admin_delete_pub_banner', {
      p_token: this.state.adminToken,
      p_id: String(id)
    });
    if(res.ok && res.data && res.data.ok === true && Array.isArray(res.data.banners)){
      this.state.pubBannerAdminList = res.data.banners.map(b=>this.sbMapPubBanner(b)).filter(Boolean);
      await this.loadPubBanners(false);
      this.toast('🗑 Bannière supprimée.');
      this.renderAdmin('bannieres');
    } else if(!this.handleAdminRpcUnauthorized(res)){
      this.toast('⛔ Suppression impossible : ' + this.formatAdminConfigErrorDetail(res));
    }
  },
  adminBannersHTML(){
    const list = Array.isArray(this.state.pubBannerAdminList) ? this.state.pubBannerAdminList : [];
    const draft = this.state.pubBannerFormDraft || { title:'', position:'center', linkUrl:'', expiresAt:'', isActive:true };
    const posLabels = { left:'Gauche', center:'Centre', right:'Droite' };
    const totalClicks = list.reduce((sum, b)=> sum + Number(b.clicksCount || 0), 0);
    const activeCount = list.filter(b=>this.isPubBannerActive(b)).length;
    const inactiveCount = list.length - activeCount;

    const errBanner = this.state.pubBannerAdminError
      ? `<div role="alert" style="background:#FEF2F2;border:1.5px solid #DC2626;color:#991B1B;border-radius:10px;padding:12px 14px;margin:10px 0 14px;font-size:13px;line-height:1.45;word-break:break-word;">
          <b>⚠️ Configuration Supabase requise</b><br>${this.escapeHtml(this.state.pubBannerAdminError)}
        </div>`
      : '';

    const fmtDate = iso=>{
      if(!iso) return 'Sans expiration';
      const d = new Date(iso);
      return Number.isNaN(d.getTime()) ? '—' : d.toLocaleDateString('fr-FR');
    };

    const previewHtml = this.state.pubBannerPreview
      ? `<img class="pub-bn-preview-img" src="${this.escapeHtml(this.state.pubBannerPreview)}" alt="Aperçu">
         <div class="pub-bn-file-meta">
           <b>${this.escapeHtml(this.state.pubBannerFile?.name || 'Image sélectionnée')}</b><br>
           Prête à être téléversée dans le bucket <code>banners</code>
           <br><button type="button" class="btn-secondary" style="margin-top:6px;padding:4px 10px;font-size:12px;" onclick="App.pubBannerClearFile()">Retirer l'image</button>
         </div>`
      : '';

    const rows = list.map(b=>{
      const expired = this.isPubBannerExpired(b);
      const isLive = b.isActive && !expired;
      const confirmDel = this.state.pubBannerDeleteConfirm === b.id;
      return `
        <div class="adm-banner-item ${isLive ? '' : 'is-off'}">
          <div class="adm-banner-preview is-full" style="background:#0F2A48;">
            ${b.imageUrl ? `<img src="${this.escapeHtml(b.imageUrl)}" alt="${this.escapeHtml(b.title)}">` : '📢'}
          </div>
          <div class="adm-banner-meta">
            <div class="adm-banner-name">
              ${this.escapeHtml(b.title || 'Sans titre')}
              <span class="slot-pill ${b.position}">${posLabels[b.position] || b.position}</span>
              ${expired
                ? '<span class="state-pill expired">Expirée</span>'
                : (b.isActive ? '<span class="state-pill on">Active</span>' : '<span class="state-pill off">Inactive</span>')}
              <span class="clicks-pill">👆 ${Number(b.clicksCount || 0)} clic${Number(b.clicksCount || 0) > 1 ? 's' : ''}</span>
            </div>
            <div class="adm-banner-tag">Expire le : <b>${fmtDate(b.expiresAt)}</b></div>
            ${b.linkUrl ? `<div class="adm-banner-link">🔗 <a href="${this.escapeHtml(b.linkUrl)}" target="_blank" rel="noopener">${this.escapeHtml(b.linkUrl)}</a></div>` : '<div class="adm-banner-tag">Aucun lien de redirection</div>'}
          </div>
          <div class="adm-banner-actions">
            <button onclick="App.pubBannerToggle('${this.escapeHtml(b.id)}', ${b.isActive ? 'false' : 'true'})">
              ${b.isActive ? '⏸ Désactiver' : '▶️ Activer'}
            </button>
            ${confirmDel
              ? `<button class="confirm-del" onclick="App.pubBannerDelete('${this.escapeHtml(b.id)}')">Confirmer</button>
                 <button onclick="App.pubBannerAskDelete('${this.escapeHtml(b.id)}')">Annuler</button>`
              : `<button class="reject" onclick="App.pubBannerAskDelete('${this.escapeHtml(b.id)}')">🗑 Supprimer</button>`}
          </div>
        </div>`;
    }).join('');

    return `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
        <h3 style="margin:0;">📣 Bannières Pub</h3>
        <button class="btn-secondary" onclick="App.loadAdminPubBanners(true)">↻ Actualiser</button>
      </div>
      <p style="color:#4A6076;font-size:13px;margin:6px 0 10px;">
        Gérez les 3 emplacements publicitaires sous les catégories (<b>Gauche</b>, <b>Centre</b>, <b>Droite</b>). Les emplacements vides ou expirés affichent automatiquement la bannière d'invitation <i>« Votre publicité ici »</i> redirigeant vers WhatsApp.
      </p>
      ${errBanner}

      <div class="pub-bn-kpis">
        <div class="pub-bn-kpi"><b>${activeCount}</b><span>Actives</span></div>
        <div class="pub-bn-kpi"><b>${inactiveCount}</b><span>Inactives / Expirées</span></div>
        <div class="pub-bn-kpi"><b>${totalClicks}</b><span>Clics totaux</span></div>
      </div>

      <div class="pub-bn-card">
        <h4>➕ Ajouter une bannière partenaire</h4>
        <div class="adm-form-grid">
          <div class="form-row">
            <label for="pubBnTitle">Nom du partenaire *</label>
            <input type="text" id="pubBnTitle" maxlength="120" value="${this.escapeHtml(draft.title || '')}" placeholder="Ex : Dakar Auto, Sénélec, Boutique..." oninput="App.pubBannerSaveDraft()">
          </div>
          <div class="form-row">
            <label for="pubBnPosition">Emplacement *</label>
            <select id="pubBnPosition" onchange="App.pubBannerSaveDraft()">
              <option value="left" ${draft.position==='left'?'selected':''}>Gauche (carré gauche)</option>
              <option value="center" ${(!draft.position || draft.position==='center')?'selected':''}>Centre (grande bannière / carrousel)</option>
              <option value="right" ${draft.position==='right'?'selected':''}>Droite (carré droit)</option>
            </select>
          </div>
        </div>
        <div class="adm-form-grid">
          <div class="form-row">
            <label for="pubBnLink">Lien de destination (site web ou WhatsApp)</label>
            <input type="url" id="pubBnLink" value="${this.escapeHtml(draft.linkUrl || '')}" placeholder="https://wa.me/221770000000 ou https://..." oninput="App.pubBannerSaveDraft()">
          </div>
          <div class="form-row">
            <label for="pubBnExpires">Date d'expiration (facultatif)</label>
            <input type="date" id="pubBnExpires" value="${this.escapeHtml(draft.expiresAt || '')}" onchange="App.pubBannerSaveDraft()">
          </div>
        </div>
        <div class="form-row">
          <label for="pubBnFile">Image de la bannière * (JPG, PNG, WebP, GIF — 5 Mo max)</label>
          <input type="file" id="pubBnFile" accept="image/*" onchange="App.pubBannerPickFile(this)">
          <div class="pub-bn-preview-wrap" id="pubBnPreviewWrap" style="display:${this.state.pubBannerPreview ? 'flex' : 'none'};">${previewHtml}</div>
        </div>
        <div class="form-row">
          <label class="checkbox-row">
            <input type="checkbox" id="pubBnActive" ${draft.isActive !== false ? 'checked' : ''} onchange="App.pubBannerSaveDraft()">
            Activer immédiatement sur la page d'accueil
          </label>
        </div>
        <button class="btn-primary" id="pubBnSubmitBtn" onclick="App.pubBannerCreate()" ${this.state.pubBannerUploading ? 'disabled' : ''}>
          ${this.state.pubBannerUploading ? '⏳ Téléversement...' : '🚀 Publier la bannière'}
        </button>
      </div>

      <h4 style="margin:18px 0 8px;">Bannières enregistrées (${list.length})</h4>
      ${this.state.pubBannerAdminLoading
        ? '<p style="color:#4A6076;font-size:13px;">Chargement des bannières depuis Supabase...</p>'
        : `<div class="adm-banner-list">${rows || '<p style="color:#4A6076;font-size:13px;">Aucune bannière partenaire pour le moment. Les 3 emplacements affichent la bannière par défaut « Votre publicité ici » vers WhatsApp.</p>'}</div>`}
    `;
  },

  /* ===== Couleurs des bannières : palette de choix rapides + aperçu live ===== */

  /* Palette prédéfinie — cliquable pour choisir la couleur en un geste
     (les champs « type=color » restent disponibles pour un choix personnalisé) */
  BN_PALETTE: ['#00B5E2','#1565C0','#3949AB','#7B3FE4','#F0326E','#E53935','#FF8B00','#FFC107','#22B573','#0B7A44','#00BFA5','#1A1A2E'],

  bnSwatchesHTML(inputId){
    return `<div class="bn-swatches" data-input="${inputId}">${this.BN_PALETTE.map(c=>
      `<button type="button" class="bn-swatch" style="background:${c}" data-hex="${c}" title="${c}" onclick="App.bnSetColor('${inputId}','${c}')"></button>`
    ).join('')}</div>`;
  },

  /* Palette d'emojis cliquables pour l'icône du partenaire */
  BN_EMOJIS: ['💸','📲','💰','🏦','🛒','🚚','🚗','🏠','✈️','🍔','🛡️','💼','💻','📱','🎯','🎁','⭐','🏆','🎉','☕','🏥','🎓','⛽','🥘'],

  bnEmojiHTML(){
    return `<div class="bn-swatches bn-emojis" id="bnEmojiPick"><button type="button" class="bn-swatch bn-emoji bn-noicon" data-emoji="" title="Aucune icône — ne pas afficher d'emoji sur la bannière" onclick="App.bnSetEmoji('')">🚫</button>${this.BN_EMOJIS.map(e=>
      `<button type="button" class="bn-swatch bn-emoji" data-emoji="${e}" title="Utiliser ${e}" onclick="App.bnSetEmoji('${e}')">${e}</button>`
    ).join('')}</div>`;
  },

  /* Clic sur un emoji de la palette → champ icône + marquage du choix */
  bnSetEmoji(e){
    const input = document.getElementById('bn_icon');
    if(input) input.value = e;
    this.bnMarkEmoji();
  },
  bnMarkEmoji(){
    const input = document.getElementById('bn_icon');
    if(!input) return;
    const val = (input.value||'').trim();
    document.querySelectorAll('#bnEmojiPick .bn-emoji').forEach(btn=>{
      btn.classList.toggle('sel', btn.dataset.emoji === val);
    });
  },

  /* Clic sur une pastille → valeur du champ + aperçu + marquage de la pastille choisie */
  bnSetColor(inputId, hex){
    const input = document.getElementById(inputId);
    if(input) input.value = hex;
    if(inputId && inputId.indexOf('cp_')===0) this.cpPreviewUpdate();
    else this.bnPreviewUpdate();
  },

  /* Aperçu du dégradé en temps réel + synchronisation des pastilles sélectionnées.
     Gère à la fois l'éditeur d'une bannière (bn_c1/bn_c2) et le panneau global (bn_g1/bn_g2). */
  bnPreviewUpdate(){
    const pairs = [
      { c1:'bn_c1', c2:'bn_c2', pv:'bnGradPreview' },
      { c1:'bn_g1', c2:'bn_g2', pv:'bnGradPreviewG' }
    ];
    for(const pr of pairs){
      const i1 = document.getElementById(pr.c1);
      if(!i1) continue;
      const c1 = i1.value || '#1565C0';
      const c2 = document.getElementById(pr.c2)?.value || '#0B7A44';
      const pv = document.getElementById(pr.pv);
      if(pv) pv.style.background = `linear-gradient(120deg,${c1},${c2})`;
    }
    // Marquage des pastilles dont la couleur correspond exactement au champ
    document.querySelectorAll('.bn-swatches').forEach(sw=>{
      const input = document.getElementById(sw.dataset.input);
      if(!input) return;
      sw.querySelectorAll('.bn-swatch').forEach(btn=>{
        btn.classList.toggle('sel', (btn.dataset.hex||'').toLowerCase() === (input.value||'').toLowerCase());
      });
    });
  },

  /* Panneau « Dégradé global » : mêmes couleurs pour toutes les bannières en un clic */
  adminBannerGlobalHTML(list){
    if(!this.state.bnGlobalOpen) return '';
    const first = list[0] || {};
    return `
      <div class="detail-card" style="margin:12px 0 18px;">
        <h3 style="margin-top:0;">🎨 Dégradé global — toutes les bannières</h3>
        <p style="color:#4A6076;font-size:13px;margin:0 0 12px;">Choisissez vos couleurs puis appliquez-les en un clic à toutes les bannières publicitaires (partenaires et sponsors).</p>
        <div class="adm-form-grid">
          <div class="form-row"><label>Couleur 1 du dégradé</label><input type="color" id="bn_g1" value="${this.escapeHtml(first.c1||'#1565C0')}" oninput="App.bnPreviewUpdate()">${this.bnSwatchesHTML('bn_g1')}</div>
          <div class="form-row"><label>Couleur 2 du dégradé</label><input type="color" id="bn_g2" value="${this.escapeHtml(first.c2||'#0B7A44')}" oninput="App.bnPreviewUpdate()">${this.bnSwatchesHTML('bn_g2')}</div>
        </div>
        <div class="form-row"><label>Aperçu (temps réel)</label><div class="bn-grad-preview" id="bnGradPreviewG" style="background:linear-gradient(120deg,${this.escapeHtml(first.c1||'#1565C0')},${this.escapeHtml(first.c2||'#0B7A44')})">Dégradé appliqué à toutes les bannières</div></div>
        <label class="checkbox-row" style="margin:10px 0 12px;"><input type="checkbox" id="bn_g_only1" checked> Changer uniquement la couleur 1 (conserve la couleur 2 de chaque bannière)</label>
        <div class="mod-actions">
          <button class="btn-primary" onclick="App.adminBannerApplyAll()">✨ Appliquer à toutes les bannières</button>
          <button class="btn-secondary" onclick="App.adminBannerToggleGlobal()">Fermer</button>
        </div>
        <div style="border-top:1.5px solid #E4E9F0;margin:16px 0 4px;padding-top:14px;">
          <h4 style="margin:0 0 6px;">🖼️ Mode d'affichage global</h4>
          <p style="color:#4A6076;font-size:12.5px;margin:0 0 10px;"><b>Avec dégradé</b> — le média (vidéo, image ou emoji) s'affiche en médaillon sur les couleurs de chaque bannière. <b>Sans dégradé</b> — le média occupe toute la bannière (aucun dégradé).</p>
          <div class="mod-actions">
            <button class="btn-primary" onclick="App.adminBannerModeAll('gradient')">🎨 Avec dégradé — médaillon sur les couleurs</button>
            <button class="btn-secondary" onclick="App.adminBannerModeAll('media')">🖼️ Sans dégradé — média plein</button>
          </div>
        </div>
      </div>`;
  },

  adminBannerToggleGlobal(){
    this.state.bnGlobalOpen = !this.state.bnGlobalOpen;
    this.renderAdmin('bannieres');
    if(this.state.bnGlobalOpen) this.bnPreviewUpdate();
  },

  async adminBannerApplyAll(){
    const c1 = document.getElementById('bn_g1')?.value || '';
    const c2 = document.getElementById('bn_g2')?.value || '';
    const onlyC1 = !!document.getElementById('bn_g_only1')?.checked;
    if(!this.state.adminToken){ this.toast('Session expirée — reconnectez-vous à votre espace admin.'); return; }
    if(!confirm(`Appliquer ce dégradé à TOUTES les bannières (${onlyC1 ? 'couleur 1 seulement' : 'couleurs 1 et 2'}) ?`)) return;
    this.clearAdminConfigError();
    try{
      if(this.isDirectSupabaseReady()){
        const base = Array.isArray(this.state.banners) ? this.state.banners : this.fallbackBanners();
        const nextList = base.map((b, i)=>this.sbSerializeBanner({ ...b, c1: c1 || b.c1, c2: onlyC1 ? b.c2 : (c2 || b.c2) }, i));
        const { ok, res, row } = await this.sbSaveAppConfig('banners', nextList);
        if(ok && Array.isArray(row.value)){
          this.state.banners = row.value.map((b, i)=>this.sbMapBanner({ ...b, sort_order: b.sort_order ?? i }));
          this.state.bnGlobalOpen = false;
          this.toast(onlyC1 ? 'Couleur 1 appliquée et enregistrée dans Supabase ✅' : 'Dégradé appliqué et enregistré dans Supabase ✅');
          this.renderPartnerBanners();
          this.adminRefreshBanners();
          return;
        }
        if(!this.handleAdminRpcUnauthorized(res)){
          this.setAdminConfigError("⛔ Échec de l'enregistrement des bannières dans Supabase", this.formatAdminConfigErrorDetail(res), this.adminConfigFailureTip(res));
          this.adminRpcErrorToast(res, "Échec de l'application globale");
        }
        return;
      }
      this.toast("Supabase n'est pas configuré.");
    }catch(e){
      this.setAdminConfigError("⛔ Erreur réseau Supabase", String(e?.message || e), "Vérifiez votre connexion internet et réessayez.");
      this.toast('Erreur réseau — réessayez.');
    }
  },

  /* Mode d'affichage global : 'gradient' (média en médaillon sur les couleurs)
     ou 'media' (média plein, sans dégradé) — appliqué à TOUTES les bannières */
  async adminBannerModeAll(mode){
    if(!this.state.adminToken){ this.toast('Session expirée — reconnectez-vous à votre espace admin.'); return; }
    const label = mode==='media' ? 'SANS dégradé (média plein, sans couleurs)' : 'AVEC dégradé (média en médaillon sur les couleurs)';
    if(!confirm(`Appliquer le mode ${label} à TOUTES les bannières ?`)) return;
    this.clearAdminConfigError();
    try{
      if(this.isDirectSupabaseReady()){
        const bgMode = mode==='media' ? 'media' : 'gradient';
        const base = Array.isArray(this.state.banners) ? this.state.banners : this.fallbackBanners();
        const nextList = base.map((b, i)=>this.sbSerializeBanner({ ...b, bgMode }, i));
        const { ok, res, row } = await this.sbSaveAppConfig('banners', nextList);
        if(ok && Array.isArray(row.value)){
          this.state.banners = row.value.map((b, i)=>this.sbMapBanner({ ...b, sort_order: b.sort_order ?? i }));
          this.toast(mode==='media' ? 'Mode « Sans dégradé » enregistré dans Supabase ✅' : 'Mode « Avec dégradé » enregistré dans Supabase ✅');
          this.renderPartnerBanners();
          this.adminRefreshBanners();
          return;
        }
        if(!this.handleAdminRpcUnauthorized(res)){
          this.setAdminConfigError("⛔ Échec de l'enregistrement du mode dans Supabase", this.formatAdminConfigErrorDetail(res), this.adminConfigFailureTip(res));
          this.adminRpcErrorToast(res, "Échec de l'application du mode");
        }
        return;
      }
      this.toast("Supabase n'est pas configuré.");
    }catch(e){
      this.setAdminConfigError("⛔ Erreur réseau Supabase", String(e?.message || e), "Vérifiez votre connexion internet et réessayez.");
      this.toast('Erreur réseau — réessayez.');
    }
  },

  /* Rafraîchit l'interface après une mutation de bannière :
     - dans l'espace admin → on re-rend l'onglet bannières
     - ailleurs (jamais censé arriver, garde-fou) → on rafraîchit juste les bannières publiques */
  adminRefreshBanners(){
    const view = (location.hash.replace('#','') || 'home').split(':')[0].replace(/^\//,'');
    if(view==='admin' || view==='moderation') this.renderAdmin('bannieres');
    else this.renderPartnerBanners();
  },

  adminBannerEdit(id){
    this.state.bnEditorId = id;
    const b = id==='new' ? null : (this.state.banners||[]).find(x=>x.id===id);
    this.state.bnImgDraft = b ? (b.img || '') : '';
    this.state.bnVideoDraft = b ? (b.video || '') : '';
    this.renderAdmin('bannieres');
    this.bnMarkEmoji();
  },
  adminBannerCancel(){
    this.state.bnEditorId = null;
    this.state.bnImgDraft = null;
    this.state.bnVideoDraft = null;
    this.renderAdmin('bannieres');
  },

  /* Image : recadrage/ compression locale (canvas) avant envoi au serveur */
  adminBannerPick(input){
    const file = input.files && input.files[0];
    if(!file) return;
    if(!/^image\//.test(file.type)){ this.toast('Choisissez un fichier image (PNG, JPG, WebP…).'); input.value=''; return; }
    const reader = new FileReader();
    reader.onload = ()=>{
      const img = new Image();
      img.onload = ()=>{
        const max = 640;
        let w = img.width, h = img.height;
        if(w > max){ h = Math.round(h * max / w); w = max; }
        const cv = document.createElement('canvas');
        cv.width = w; cv.height = h;
        cv.getContext('2d').drawImage(img, 0, 0, w, h);
        this.state.bnImgDraft = cv.toDataURL('image/jpeg', 0.85);
        this.adminBannerRefreshImgPreview();
      };
      img.onerror = ()=>this.toast('Image illisible — essayez un autre fichier.');
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  },
  adminBannerRefreshImgPreview(){
    const pv = document.getElementById('bnImgPreview');
    if(pv) pv.innerHTML = this.state.bnImgDraft ? `<img class="adm-img-preview" src="${this.state.bnImgDraft}" alt="Aperçu du visuel">` : '';
    const rm = document.getElementById('bnImgRemove');
    if(rm) rm.style.display = this.state.bnImgDraft ? '' : 'none';
  },
  adminBannerRemoveImg(){
    this.state.bnImgDraft = '';
    this.adminBannerRefreshImgPreview();
  },

  /* Vidéo : contrôle du type et du poids (8 Mo max) puis aperçu local avant enregistrement */
  adminBannerPickVideo(input){
    const file = input.files && input.files[0];
    if(!file) return;
    if(!/^video\//.test(file.type)){ this.toast('Choisissez un fichier vidéo (MP4, WebM…).'); input.value=''; return; }
    const MAX = 8 * 1024 * 1024;
    if(file.size > MAX){ this.toast('Vidéo trop lourde (8 Mo maximum) — choisissez un clip plus court ou compressez-la.'); input.value=''; return; }
    const reader = new FileReader();
    reader.onload = ()=>{
      this.state.bnVideoDraft = reader.result;
      this.adminBannerRefreshVideoPreview();
    };
    reader.onerror = ()=>this.toast('Vidéo illisible — essayez un autre fichier.');
    reader.readAsDataURL(file);
  },
  adminBannerRefreshVideoPreview(){
    const pv = document.getElementById('bnVideoPreview');
    if(pv) pv.innerHTML = this.state.bnVideoDraft ? `<video class="adm-video-preview" src="${this.state.bnVideoDraft}" controls muted loop playsinline></video>` : '';
    const rm = document.getElementById('bnVideoRemove');
    if(rm) rm.style.display = this.state.bnVideoDraft ? '' : 'none';
  },
  adminBannerRemoveVideo(){
    this.state.bnVideoDraft = '';
    this.adminBannerRefreshVideoPreview();
  },

  async adminBannerSave(){
    const name = (document.getElementById('bn_name')?.value || '').trim();
    if(!name){ this.toast('Le nom du partenaire est obligatoire.'); return; }
    const body = {
      name,
      icon: (document.getElementById('bn_icon')?.value || '').trim(),
      tagline: (document.getElementById('bn_tagline')?.value || '').trim(),
      cta: (document.getElementById('bn_cta')?.value || '').trim() || 'En savoir plus',
      link: (document.getElementById('bn_link')?.value || '').trim(),
      c1: document.getElementById('bn_c1')?.value || '#1565C0',
      c2: document.getElementById('bn_c2')?.value || '#0B7A44',
      slot: document.getElementById('bn_slot')?.value || 'carrousel',
      active: !!document.getElementById('bn_active')?.checked,
      img: this.state.bnImgDraft === '' ? null : (this.state.bnImgDraft || null),
      video: this.state.bnVideoDraft === '' ? null : (this.state.bnVideoDraft || null),
      bgMode: document.getElementById('bn_bgmode')?.value || 'gradient'
    };
    if(!this.state.adminToken){ this.toast('Session expirée — reconnectez-vous à votre espace admin.'); return; }
    this.clearAdminConfigError();
    const isEdit = this.state.bnEditorId && this.state.bnEditorId !== 'new';
    try{
      if(this.isDirectSupabaseReady()){
        const current = Array.isArray(this.state.banners) ? [...this.state.banners] : this.fallbackBanners();
        const targetId = isEdit ? this.state.bnEditorId : this.sbGenId('b');
        const nextBanner = { ...body, id: targetId };
        const idx = current.findIndex(x=>x.id===targetId);
        if(idx >= 0){
          current[idx] = { ...current[idx], ...nextBanner };
        } else {
          current.push(nextBanner);
        }
        const payload = current.map((b, i)=>this.sbSerializeBanner(b, i));
        const { ok, res, row } = await this.sbSaveAppConfig('banners', payload);
        if(ok && Array.isArray(row.value)){
          this.state.banners = row.value.map((b, i)=>this.sbMapBanner({ ...b, sort_order: b.sort_order ?? i }));
          this.state.bnEditorId = null;
          this.state.bnImgDraft = null;
          this.state.bnVideoDraft = null;
          this.toast(isEdit ? 'Bannière mise à jour dans Supabase ✅' : 'Partenaire ajouté dans Supabase ✅');
          this.renderPartnerBanners();
          this.adminRefreshBanners();
          return;
        }
        if(!this.handleAdminRpcUnauthorized(res)){
          this.setAdminConfigError("⛔ Échec de l'enregistrement de la bannière dans Supabase", this.formatAdminConfigErrorDetail(res), this.adminConfigFailureTip(res));
          this.adminRpcErrorToast(res, "Échec de l'enregistrement de la bannière");
        }
        return;
      }
      this.toast("Supabase n'est pas configuré.");
    }catch(e){
      this.setAdminConfigError("⛔ Erreur réseau Supabase", String(e?.message || e), "Vérifiez votre connexion internet et réessayez.");
      this.toast('Erreur réseau — réessayez.');
    }
  },

  async adminBannerDelete(id){
    const current = Array.isArray(this.state.banners) ? [...this.state.banners] : this.fallbackBanners();
    const b = current.find(x=>x.id===id);
    if(!confirm(`Supprimer la bannière « ${b ? b.name : '?'} » ?`)) return;
    if(!this.state.adminToken){ this.toast('Session expirée — reconnectez-vous.'); return; }
    this.clearAdminConfigError();
    try{
      if(this.isDirectSupabaseReady()){
        const payload = current.filter(x=>x.id!==id).map((x, i)=>this.sbSerializeBanner(x, i));
        const { ok, res, row } = await this.sbSaveAppConfig('banners', payload);
        if(ok && Array.isArray(row.value)){
          this.state.banners = row.value.map((x, i)=>this.sbMapBanner({ ...x, sort_order: x.sort_order ?? i }));
          this.toast('Bannière supprimée de Supabase ✅');
          this.renderPartnerBanners();
          this.adminRefreshBanners();
          return;
        }
        if(!this.handleAdminRpcUnauthorized(res)){
          this.setAdminConfigError("⛔ Échec de la suppression de la bannière", this.formatAdminConfigErrorDetail(res), this.adminConfigFailureTip(res));
          this.adminRpcErrorToast(res, 'Suppression de la bannière impossible');
        }
        return;
      }
      this.toast('Suppression impossible.');
    }catch(e){
      this.setAdminConfigError("⛔ Erreur réseau Supabase", String(e?.message || e), "Vérifiez votre connexion internet et réessayez.");
      this.toast('Erreur réseau — réessayez.');
    }
  },

  async adminBannerMove(id, dir){
    const list = Array.isArray(this.state.banners) ? [...this.state.banners] : this.fallbackBanners();
    const i = list.findIndex(b=>b.id===id);
    const j = i + dir;
    if(i<0 || j<0 || j>=list.length) return;
    [list[i], list[j]] = [list[j], list[i]];
    if(!this.state.adminToken){ this.toast('Session expirée — reconnectez-vous.'); return; }
    this.clearAdminConfigError();
    try{
      if(this.isDirectSupabaseReady()){
        const payload = list.map((b, idx)=>this.sbSerializeBanner(b, idx));
        const { ok, res, row } = await this.sbSaveAppConfig('banners', payload);
        if(ok && Array.isArray(row.value)){
          this.state.banners = row.value.map((b, idx)=>this.sbMapBanner({ ...b, sort_order: b.sort_order ?? idx }));
          this.renderPartnerBanners();
          this.adminRefreshBanners();
          return;
        }
        if(!this.handleAdminRpcUnauthorized(res)){
          this.setAdminConfigError("⛔ Échec de la réorganisation des bannières", this.formatAdminConfigErrorDetail(res), this.adminConfigFailureTip(res));
          this.adminRpcErrorToast(res, 'Réorganisation impossible');
        }
        return;
      }
    }catch(e){
      this.setAdminConfigError("⛔ Erreur réseau Supabase", String(e?.message || e), "Vérifiez votre connexion internet et réessayez.");
      this.toast('Erreur réseau — réessayez.');
    }
  },

  async adminBannerToggle(id){
    const current = Array.isArray(this.state.banners) ? [...this.state.banners] : this.fallbackBanners();
    const b = current.find(x=>x.id===id);
    if(!b) return;
    if(!this.state.adminToken){ this.toast('Session expirée — reconnectez-vous.'); return; }
    this.clearAdminConfigError();
    try{
      if(this.isDirectSupabaseReady()){
        const nextActive = !b.active;
        const payload = current.map((x, idx)=>this.sbSerializeBanner(x.id===id ? { ...x, active: nextActive } : x, idx));
        const { ok, res, row } = await this.sbSaveAppConfig('banners', payload);
        if(ok && Array.isArray(row.value)){
          this.state.banners = row.value.map((x, idx)=>this.sbMapBanner({ ...x, sort_order: x.sort_order ?? idx }));
          this.toast(nextActive ? 'Bannière affichée sur le site ✅' : 'Bannière masquée du site ✅');
          this.renderPartnerBanners();
          this.adminRefreshBanners();
          return;
        }
        if(!this.handleAdminRpcUnauthorized(res)){
          this.setAdminConfigError("⛔ Échec de la modification de la bannière", this.formatAdminConfigErrorDetail(res), this.adminConfigFailureTip(res));
          this.adminRpcErrorToast(res, 'Action impossible sur la bannière');
        }
        return;
      }
      this.toast('Action impossible.');
    }catch(e){
      this.setAdminConfigError("⛔ Erreur réseau Supabase", String(e?.message || e), "Vérifiez votre connexion internet et réessayez.");
      this.toast('Erreur réseau — réessayez.');
    }
  },

  /* ---------- SIMULATEUR DE CRÉDIT (annonces immobilier / véhicules) ---------- */

  /* Partenaires de crédit de secours (si le serveur est injoignable) — miroir des défauts serveur */
  FALLBACK_CREDIT: [
    { id:'creditsn',   name:'Crédit Sénégal',   icon:'🏦', img:null, tagline:'Crédit immobilier et auto aux meilleurs taux, réponse en 48 h.',  rate:6.5, minAmount:500000,  maxAmount:50000000, maxMonths:84,  cta:'Demander un crédit',     link:'', c1:'#1565C0', c2:'#0B7A44', active:true },
    { id:'microfin',   name:'MicroFin Afrique', icon:'💰', img:null, tagline:'Microcrédit rapide de 100 000 à 5 000 000 FCFA, sans garantie.', rate:12,  minAmount:100000,  maxAmount:5000000,  maxMonths:36,  cta:'Obtenir un financement', link:'', c1:'#FF8B00', c2:'#E2571B', active:true },
    { id:'immocredit', name:'Immo Crédit Plus', icon:'🏠', img:null, tagline:"Financez votre logement dès 7 % par an, jusqu'à 120 mois.",      rate:7.2, minAmount:1000000, maxAmount:75000000, maxMonths:120, cta:'Simuler mon prêt',       link:'', c1:'#7B3FE4', c2:'#4A22B8', active:true }
  ],

  async loadCreditPartners(){
    if(this.isDirectSupabaseReady()){
      try{
        const map = await this.sbFetchAppConfig();
        if(map && Object.prototype.hasOwnProperty.call(map, 'credit_partners') && Array.isArray(map.credit_partners)){
          this.sbApplyAppConfigMap(map);
          this._appConfigFetchedAt = Date.now();
        } else if(!(this._appConfigLoadedKeys instanceof Set && this._appConfigLoadedKeys.has('credit_partners'))){
          const list = await this.sbFetchCreditPartners(false);
          if(Array.isArray(list) && list.length) this.state.creditPartners = list;
        }
      }catch(e){ /* hors ligne : valeurs de secours */ }
    } else {
      try{
        const r = await fetch('/api/credit-partners', { cache:'no-store' });
        const d = await r.json();
        if(d && d.ok && Array.isArray(d.creditPartners) && d.creditPartners.length) this.state.creditPartners = d.creditPartners;
      }catch(e){ /* hors ligne : valeurs de secours */ }
    }
    if(this.state.creditPartners === null || this.state.creditPartners === undefined) this.state.creditPartners = this.FALLBACK_CREDIT.map(p=>({...p}));
  },

  /* ---------- IDENTITÉ DU SITE & PIED DE PAGE (réglages admin) ---------- */
  FALLBACK_SITE: {
    logoImg: null,
    logoName: 'Airbubess',
    footerAbout: '',
    footerContact: '',
    copyright: '© 2026 Airbubess Sénégal — Tous droits réservés. La plateforme sénégalaise de petites annonces gratuites : immobilier, véhicules, emploi et services.',
    social: { facebook:'', x:'', instagram:'', youtube:'', linkedin:'' },
    mobileApps: { googlePlayUrl:'', googlePlayVisible:true, appStoreUrl:'', appStoreVisible:true },
    footerPages: {},
    videoBanner: { active:true, title:'Découvrez les nouvelles offres en vidéo', subtitle:'Visites, démonstrations et bons plans en vidéo sur YouTube', channels: [], videos: [] }
  },

  /* Icônes des réseaux sociaux du pied de page (SVG inline, couleur héritée) */
  FOOTER_SOCIALS: [
    { key:'facebook',  label:'Facebook',       svg:`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M22 12.06C22 6.51 17.52 2 12 2S2 6.51 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94Z"/></svg>` },
    { key:'x',         label:'X (Twitter)',    svg:`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M18.9 2H22l-7.6 8.68L23 22h-6.9l-5.4-6.62L4.4 22H1.3l8.1-9.26L1 2h7.1l4.9 6.05L18.9 2Zm-1.2 18h1.7L7.4 3.9H5.6L17.7 20Z"/></svg>` },
    { key:'instagram', label:'Instagram',      svg:`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2.2c2.7 0 3 .01 4.12.06 1.12.05 1.88.23 2.55.49.69.27 1.28.63 1.86 1.21.58.58.94 1.17 1.21 1.86.26.67.44 1.43.49 2.55.05 1.12.06 1.42.06 4.12s-.01 3-.06 4.12c-.05 1.12-.23 1.88-.49 2.55-.27.69-.63 1.28-1.21 1.86-.58.58-1.17.94-1.86 1.21-.67.26-1.43.44-2.55.49-1.12.05-1.42.06-4.12.06s-3-.01-4.12-.06c-1.12-.05-1.88-.23-2.55-.49a5.15 5.15 0 0 1-1.86-1.21 5.15 5.15 0 0 1-1.21-1.86c-.26-.67-.44-1.43-.49-2.55C2.21 15 2.2 14.7 2.2 12s.01-3 .06-4.12c.05-1.12.23-1.88.49-2.55.27-.69.63-1.28 1.21-1.86A5.15 5.15 0 0 1 5.82 2.26c.67-.26 1.43-.44 2.55-.49C9.49 2.21 9.8 2.2 12 2.2Zm0 1.8c-2.66 0-2.97.01-4.02.06-.97.04-1.5.21-1.85.34-.46.18-.79.4-1.14.75-.35.35-.57.68-.75 1.14-.13.35-.3.88-.34 1.85C3.85 9.03 3.84 9.34 3.84 12s.01 2.97.06 4.02c.04.97.21 1.5.34 1.85.18.46.4.79.75 1.14.35.35.68.57 1.14.75.35.13.88.3 1.85.34 1.05.05 1.36.06 4.02.06s2.97-.01 4.02-.06c.97-.04 1.5-.21 1.85-.34.46-.18.79-.4 1.14-.75.35-.35.57-.68.75-1.14.13-.35.3-.88.34-1.85.05-1.05.06-1.36.06-4.02s-.01-2.97-.06-4.02c-.04-.97-.21-1.5-.34-1.85a3.03 3.03 0 0 0-.75-1.14 3.03 3.03 0 0 0-1.14-.75c-.35-.13-.88-.3-1.85-.34C14.97 4.01 14.66 4 12 4Zm0 3.05a4.95 4.95 0 1 1 0 9.9 4.95 4.95 0 0 1 0-9.9Zm0 1.8a3.15 3.15 0 1 0 0 6.3 3.15 3.15 0 0 0 0-6.3Zm5.15-2a1.16 1.16 0 1 1-2.32 0 1.16 1.16 0 0 1 2.32 0Z"/></svg>` },
    { key:'youtube',   label:'YouTube',        svg:`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M23.5 6.5s-.23-1.64-.94-2.36c-.9-.95-1.9-.95-2.36-1C17 2.8 12 2.8 12 2.8h-.01s-5 0-8.19.34c-.46.05-1.46.05-2.36 1C.73 4.86.5 6.5.5 6.5S.25 8.42.25 10.35v1.78c0 1.93.25 3.85.25 3.85s.23 1.64.94 2.36c.9.95 2.08.92 2.6 1.02C5.9 19.55 12 19.62 12 19.62s5 0 8.2-.34c.46-.05 1.46-.05 2.36-1 .71-.72.94-2.36.94-2.36s.25-1.92.25-3.85v-1.78c0-1.93-.25-3.85-.25-3.85ZM9.75 14.02V8.36l5.75 2.84-5.75 2.82Z"/></svg>` },
    { key:'linkedin',  label:'LinkedIn',       svg:`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z"/></svg>` },
    { key:'tiktok',    label:'TikTok',         svg:`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>` },
    { key:'whatsapp',  label:'WhatsApp',       svg:`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413"/></svg>` }
  ],

  /* Charge les réglages du site (logo, nom, textes, réseaux sociaux) */
  async loadSiteSettings(){
    if(this.isDirectSupabaseReady()){
      try{
        const map = await this.sbFetchAppConfig();
        if(map && Object.prototype.hasOwnProperty.call(map, 'site_settings') && map.site_settings && typeof map.site_settings === 'object'){
          this.sbApplyAppConfigMap(map);
          this._appConfigFetchedAt = Date.now();
        } else if(!(this._appConfigLoadedKeys instanceof Set && this._appConfigLoadedKeys.has('site_settings'))){
          const res = await this.sbRestFetch('/site_settings?id=eq.default&select=*', { method:'GET' }, false);
          if(res.ok && Array.isArray(res.data) && res.data[0]){
            this.sbApplySiteSettingsRow(res.data[0]);
          }
        }
      }catch(e){ /* hors ligne : valeurs d'origine */ }
    } else {
      try{
        const r = await fetch('/api/site-settings', { cache:'no-store' });
        const d = await r.json();
        if(d && d.ok && d.settings){
          const s = d.settings;
          this.state.siteSettings = { ...this.FALLBACK_SITE, ...s, social: { ...this.FALLBACK_SITE.social, ...(s.social||{}) }, videoBanner: { ...this.FALLBACK_SITE.videoBanner, ...(s.videoBanner||{}) } };
        }
      }catch(e){ /* hors ligne : valeurs d'origine */ }
    }
    if(!this.state.siteSettings) this.state.siteSettings = JSON.parse(JSON.stringify(this.FALLBACK_SITE));
    this.applySiteSettings();
    // La bannière YouTube vit dans la page d'accueil (#app) : re-rendu si l'utilisateur y est déjà.
    const h = location.hash.replace('#','');
    if(h==='' || h.startsWith('home')) this.renderHome();
  },

  /* Logo effectivement affiché (personnalisé ou fichier d'origine) */
  siteLogoSrc(){
    const s = this.state.siteSettings;
    return (s && s.logoImg) ? s.logoImg : (this.state.defaultLogoSrc || '/logo.png');
  },
  siteName(){
    const s = this.state.siteSettings;
    return (s && s.logoName) ? s.logoName : 'Airbubess';
  },

  /* Applique les réglages au shell statique : en-tête, assistante, pied de page */
  applySiteSettings(){
    const s = this.state.siteSettings || this.FALLBACK_SITE;
    /* Sécurité : capture du logo d'origine si init() n'a pas pu le faire (src encore intact). */
    if(!this.state.defaultLogoSrc){
      const cur = document.querySelector('header.site-header .logo img');
      if(cur && cur.src) this.state.defaultLogoSrc = cur.src;
    }
    const rawName = String(s.logoName || 'Airbubess').trim();
    const name = /^airbubess\s+s[ée]n[ée]gal$/i.test(rawName) ? 'Airbubess' : rawName;
    const logoSrc = s.logoImg || this.state.defaultLogoSrc || '/logo.png';
    // En-tête : logo image + nom du site
    document.querySelectorAll('header.site-header .logo').forEach(a=>{
      const img = a.querySelector('img');
      if(img){ img.src = logoSrc; img.alt = name; }
      const span = a.querySelector('span');
      if(span) span.textContent = name;
    });
    // Assistante IA : bulle flottante + panneau + titre de marque
    document.querySelectorAll('.ai-fab-logo, .ai-logo').forEach(img=>{ img.src = logoSrc; });
    const aiBrand = document.querySelector('.ai-brand');
    if(aiBrand) aiBrand.textContent = name;
    document.title = name + ' | Petites annonces gratuites au Sénégal';
    // Pied de page : marque, à propos, contact, copyright
    const fb = document.getElementById('footerBrand');
    if(fb) fb.textContent = name;
    const fa = document.getElementById('footerAbout');
    if(fa){
      const about = (s.footerAbout||'').trim();
      fa.textContent = about;
      fa.style.display = about ? '' : 'none';
    }
    const fc = document.getElementById('footerContact');
    if(fc){
      const contact = (s.footerContact||'').trim();
      fc.innerHTML = contact ? contact.split(/\n+/).map(l=>'<div>'+this.escapeHtml(l)+'</div>').join('') : '';
      fc.style.display = contact ? '' : 'none';
    }
    const fcopy = document.getElementById('footerCopy');
    if(fcopy) fcopy.textContent = s.copyright || '';
    // Boutons Google Play / App Store
    const fsb = document.getElementById('footerStoreBadges');
    if(fsb) fsb.innerHTML = this.footerStoreBadgesHTML(s);
    // Réseaux sociaux
    const fs = document.getElementById('footerSocial');
    if(fs) fs.innerHTML = this.footerSocialHTML(s);
  },

  FOOTER_PRIMARY_SOCIALS: ['facebook','x','instagram','youtube','linkedin'],

  footerStoreBadgesHTML(s){
    const ma = this.normalizeMobileApps(s.mobileApps);
    const items = [];
    if(ma.googlePlayVisible){
      const url = this.sanitizeExternalUrl(ma.googlePlayUrl);
      const attrs = url
        ? `href="${this.escapeHtml(url)}" target="_blank" rel="noopener noreferrer" title="Télécharger sur Google Play"`
        : `href="#" onclick="App.toast('📱 Application mobile bientôt disponible !');return false;" title="Application mobile bientôt disponible"`;
      items.push(`<a ${attrs} class="store-badge" aria-label="Disponible sur Google Play">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z"/></svg>
        <span class="store-txt"><small>Disponible sur</small><b>Google Play</b></span>
      </a>`);
    }
    if(ma.appStoreVisible){
      const url = this.sanitizeExternalUrl(ma.appStoreUrl);
      const attrs = url
        ? `href="${this.escapeHtml(url)}" target="_blank" rel="noopener noreferrer" title="Télécharger dans l'App Store"`
        : `href="#" onclick="App.toast('📱 Application mobile bientôt disponible !');return false;" title="Application mobile bientôt disponible"`;
      items.push(`<a ${attrs} class="store-badge" aria-label="Télécharger dans l'App Store">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>
        <span class="store-txt"><small>Télécharger dans</small><b>App Store</b></span>
      </a>`);
    }
    return items.join('');
  },

  /* Icônes sociales (5 réseaux) : ouverture dans un nouvel onglet si URL configurée.
     Sans aucune URL renseignée, les 5 icônes restent affichées en aperçu. */
  footerSocialHTML(s){
    const soc = s.social || {};
    const list = this.FOOTER_SOCIALS.filter(n => this.FOOTER_PRIMARY_SOCIALS.includes(n.key));
    const configured = list.filter(n => this.sanitizeExternalUrl(soc[n.key]));
    const icons = configured.length ? configured : list;
    return icons.map(n=>{
      const url = this.sanitizeExternalUrl(soc[n.key]);
      const href = url
        ? `href="${this.escapeHtml(url)}" target="_blank" rel="noopener noreferrer"`
        : `href="#" onclick="return false;"`;
      return `<a ${href} class="social-icon-btn" aria-label="${n.label}" title="${url ? n.label : n.label + ' (bientôt)'}">${n.svg}</a>`;
    }).join('');
  },

  /* Bannière « chaînes YouTube » de la page d'accueil (contenu édité depuis l'admin).
     Les vidéos (lien YouTube ou fichier téléversé) s'affichent en format vertical
     Shorts 9:16 (1080 × 1920), sur 4 colonnes (2 sur mobile). La première démarre
     automatiquement (son coupé) ; les autres se lancent au clic, avec le son. */
  videoBannerHTML(){
    const vb = (this.state.siteSettings && this.state.siteSettings.videoBanner) || this.FALLBACK_SITE.videoBanner;
    if(!vb || vb.active===false) return '';
    const ytSvg = (this.FOOTER_SOCIALS.find(n=>n.key==='youtube')||{}).svg || '';
    const vids = (vb.videos||[]).filter(v=> (v.kind==='youtube'&&v.vid) || v.src);
    let shorts = '';
    if(vids.length){
      shorts = `<div class="vb-shorts">${vids.map((v,i)=>this.vbShortHTML(v,i)).join('')}</div>`;
    }
    const chans = (vb.channels||[]).filter(c=>c.url);
    let cards;
    if(chans.length){
      cards = chans.map(c=>`<a class="vb-channel" href="${this.escapeHtml(c.url)}" target="_blank" rel="noopener" title="${this.escapeHtml(c.name||'Chaîne YouTube')}">
        ${c.img?`<img src="${c.img}" alt="">`:`<span class="vb-channel-ico">${ytSvg}</span>`}
        <span><span class="vb-channel-name">${this.escapeHtml(c.name||'Chaîne YouTube')}</span><small>Voir la chaîne ↗</small></span>
      </a>`).join('');
    } else if(!vids.length){
      const soc = (this.state.siteSettings && this.state.siteSettings.social) || {};
      const u = (soc.youtube||'').trim();
      cards = `<a class="vb-channel" ${u?`href="${this.escapeHtml(u)}" target="_blank" rel="noopener"`:'href="#" onclick="return false;"'}>
        <span class="vb-channel-ico">${ytSvg}</span>
        <span><span class="vb-channel-name">Retrouvez-nous sur YouTube</span><small>${u?"S'abonner ↗":'Bientôt disponible'}</small></span>
      </a>`;
    } else {
      cards = '';
    }
    return `
      <div class="video-banner">
        <div class="vb-head">
          <span class="vb-icon">${ytSvg}</span>
          <div class="vb-titles">
            <h3>${this.escapeHtml(vb.title||'Découvrez les nouvelles offres en vidéo')}</h3>
            ${vb.subtitle?`<p>${this.escapeHtml(vb.subtitle)}</p>`:''}
          </div>
        </div>
        ${shorts}
        ${cards?`<div class="vb-channels">${cards}</div>`:''}
      </div>`;
  },

  /* Extrait l'ID d'une vidéo YouTube depuis un lien (watch, youtu.be, shorts, embed, live) */
  ytExtractId(u){
    const s = String(u||'').trim();
    if(!s) return '';
    const m = s.match(/(?:youtube\.com\/(?:watch\?.*?v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{6,20})/);
    if(m) return m[1];
    if(/^[A-Za-z0-9_-]{8,15}$/.test(s)) return s; /* ID déjà extrait collé directement */
    return '';
  },
  ytThumbUrl(vid){ return 'https://i.ytimg.com/vi/'+encodeURIComponent(vid)+'/hqdefault.jpg'; },

  /* Lecteur intégré d'une carte : iframe YouTube ou <video> pour un fichier téléversé.
     auto=true → démarre immédiatement, son coupé (autorisé par les navigateurs). */
  vbPlayerHTML(v, auto){
    if(v.kind==='youtube' && v.vid){
      const src = 'https://www.youtube.com/embed/'+encodeURIComponent(v.vid)+'?rel=0&playsinline=1&autoplay=1'+(auto?'&mute=1':'');
      return `<iframe src="${src}" title="${this.escapeHtml(v.title||'Vidéo')}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
    }
    if(v.src){
      return `<video class="vb-video" src="${this.escapeHtml(v.src)}" controls playsinline preload="metadata"${auto?' autoplay muted loop':' autoplay'}></video>`;
    }
    return '';
  },
  /* Carte verticale 9:16 (format Shorts). i=0 → lecteur actif immédiatement (son coupé). */
  vbShortHTML(v, i){
    const t = this.escapeHtml(v.title||'Vidéo');
    const kind = v.kind==='youtube'?'Shorts':'Vidéo';
    const ytLink = (v.kind==='youtube'&&v.vid)
      ? `<a class="vb-short-yt" href="https://www.youtube.com/watch?v=${encodeURIComponent(v.vid)}" target="_blank" rel="noopener" title="Voir sur YouTube" onclick="event.stopPropagation()">YouTube ↗</a>` : '';
    if(i===0){
      return `<div class="vb-short playing" data-vb-short="${this.escapeHtml(v.id)}">${this.vbPlayerHTML(v, true)}<span class="vb-short-kind">${kind}</span><span class="vb-short-t">${t}</span></div>`;
    }
    const poster = (v.kind==='youtube'&&v.vid)
      ? `<img src="${this.escapeHtml(v.thumb||this.ytThumbUrl(v.vid))}" alt="" loading="lazy">`
      : v.src ? `<video src="${this.escapeHtml(v.src)}" muted preload="metadata"></video>` : '';
    return `<button type="button" class="vb-short" data-vb-short="${this.escapeHtml(v.id)}" onclick="App.vbShortPlay('${this.escapeHtml(v.id)}')" title="${t}" aria-label="Lire la vidéo ${t}">
      ${poster}
      <span class="vb-short-play">▶</span>
      <span class="vb-short-kind">${kind}</span>
      ${ytLink}
      <span class="vb-short-t">${t}</span>
    </button>`;
  },
  /* Clic sur une carte : la vidéo se lance DANS la carte, avec le son */
  vbShortPlay(id){
    const vb = (this.state.siteSettings && this.state.siteSettings.videoBanner) || this.FALLBACK_SITE.videoBanner;
    const v = ((vb&&vb.videos)||[]).find(x=>x.id===id);
    const card = document.querySelector('.vb-short[data-vb-short="'+id+'"]');
    if(!v || !card) return;
    card.classList.add('playing');
    card.innerHTML = this.vbPlayerHTML(v, false)+'<span class="vb-short-kind">'+(v.kind==='youtube'?'Shorts':'Vidéo')+'</span>';
  },

  creditPool(){ const l=this.state.creditPartners; return (l&&l.length)?l.filter(p=>p.active):[]; },
  creditEligible(ad){ return !!ad && (ad.category==='immobilier' || ad.category==='vehicules'); },

  creditMonthOptions(p){
    const max = Math.max(6, Math.min(360, Math.round(Number(p.maxMonths)||60)));
    const out=[];
    for(let m=6; m<=max; m+=6) out.push(m);
    if(!out.includes(max)) out.push(max);
    return out;
  },

  /* Bloc simulateur injecté dans la colonne latérale du détail d'annonce */
  creditSimHTML(ad){
    const list = this.creditPool();
    if(!list.length) return '';
    const p = list[0];
    const price = ad.gratuit ? 0 : Math.round(Number(ad.price)||0);
    const montant = price >= 50000 ? price : 1000000;
    const months = this.creditMonthOptions(p);
    const defMonths = months.includes(24) ? 24 : months[months.length-1];
    return `
    <div class="credit-sim" id="creditSim">
      <div class="cs-head"><span class="cs-title">🧮 Simulateur de crédit</span><span class="cs-sponsor">Sponsorisé</span></div>
      <div class="cs-partners">${list.map((pp,i)=>`<button type="button" class="cs-partner ${i===0?'sel':''}" data-i="${i}" onclick="App.creditPickPartner(${i})">${pp.img?`<img src="${pp.img}" alt="">`:`<span class="cs-p-ico">${pp.icon||'🏦'}</span>`}<span>${this.escapeHtml(pp.name)}</span><b>${String(pp.rate).replace('.',',')}\u00a0%</b></button>`).join('')}</div>
      <div class="form-row"><label>Montant du crédit (FCFA)</label><input type="number" id="cs_amount" min="10000" step="50000" value="${montant}" oninput="App.creditSimUpdate()"></div>
      <div class="cs-grid2">
        <div class="form-row"><label>Durée (mois)</label><select id="cs_months" onchange="App.creditSimUpdate()">${months.map(m=>`<option value="${m}" ${m===defMonths?'selected':''}>${m} mois</option>`).join('')}</select></div>
        <div class="form-row"><label>Taux annuel (%)</label><input type="number" id="cs_rate" min="0" max="100" step="0.1" value="${p.rate}" oninput="App.creditSimUpdate()"></div>
      </div>
      <div class="cs-result" id="cs_result"></div>
      <div class="cs-partner-line" id="cs_pline"></div>
      <div id="cs_cta_wrap"></div>
      <p class="cs-disclaimer">Simulation indicative — hors frais de dossier et assurance, sous réserve d'étude et d'acceptation par le partenaire. Le taux réel peut varier selon votre dossier.</p>
    </div>`;
  },

  creditCurrentPartner(){
    const sel = document.querySelector('#creditSim .cs-partner.sel');
    const list = this.creditPool();
    const i = sel ? (Number(sel.dataset.i)||0) : 0;
    return list[i] || list[0] || null;
  },

  /* Sélection d'un partenaire dans le simulateur : taux, durées et montants adaptés */
  creditPickPartner(i){
    const list = this.creditPool();
    const p = list[i];
    if(!p) return;
    document.querySelectorAll('#creditSim .cs-partner').forEach((b,idx)=>b.classList.toggle('sel', idx===i));
    const monthsSel = document.getElementById('cs_months');
    const rate = document.getElementById('cs_rate');
    const amount = document.getElementById('cs_amount');
    if(rate) rate.value = p.rate;
    if(monthsSel){
      const months = this.creditMonthOptions(p);
      const cur = Number(monthsSel.value)||24;
      const capped = Math.min(cur, months[months.length-1]);
      const def = months.includes(capped) ? capped : (months.includes(24)?24:months[months.length-1]);
      monthsSel.innerHTML = months.map(m=>`<option value="${m}" ${m===def?'selected':''}>${m} mois</option>`).join('');
    }
    if(amount && p.maxAmount){
      const v = Number(amount.value)||0;
      const clamped = Math.min(Math.max(v, p.minAmount||0), p.maxAmount);
      amount.value = Math.max(0, Math.round(clamped));
    }
    this.creditSimUpdate();
  },

  /* Calcul de la mensualité : M = C·t / (1−(1+t)^−n), t = taux annuel/12 */
  creditSimUpdate(){
    const sim = document.getElementById('creditSim');
    if(!sim) return;
    const p = this.creditCurrentPartner();
    const amount = Number((document.getElementById('cs_amount')||{}).value)||0;
    const months = Number((document.getElementById('cs_months')||{}).value)||0;
    const rate = Number((document.getElementById('cs_rate')||{}).value)||0;
    const pline = document.getElementById('cs_pline');
    const wrap = document.getElementById('cs_cta_wrap');
    const res = document.getElementById('cs_result');
    if(pline && p){
      pline.innerHTML = `${p.img?`<img class="cs-pline-logo" src="${p.img}" alt="">`:`<span class="cs-p-ico">${p.icon||'🏦'}</span>`} Offre de <b>${this.escapeHtml(p.name)}</b>${p.tagline?` — ${this.escapeHtml(p.tagline)}`:''}<span class="cs-pline-range">${this.fmtPrice(p.minAmount)} à ${this.fmtPrice(p.maxAmount)} · jusqu'à ${p.maxMonths} mois</span>`;
    }
    if(wrap && p){
      wrap.innerHTML = p.link
        ? `<a class="cs-cta" href="${this.escapeHtml(p.link)}" target="_blank" rel="noopener">${this.escapeHtml(p.cta||'Demander ce crédit')} ↗</a>`
        : `<button type="button" class="cs-cta" onclick="App.toast('Contactez « ${this.escapeHtml(p.name)} » — coordonnées à préciser par l\\'administrateur.')">${this.escapeHtml(p.cta||'Demander ce crédit')}</button>`;
    }
    if(!res) return;
    if(amount<=0 || months<=0){
      res.innerHTML = `<div><div class="cs-sub">Mensualité estimée</div><div class="cs-mens">—</div></div><div class="cs-detail">Renseignez un montant et une durée valides.</div>`;
      return;
    }
    const t = rate/100/12;
    const mensualite = t>0 ? (amount*t)/(1-Math.pow(1+t,-months)) : amount/months;
    const total = mensualite*months;
    const interets = total-amount;
    res.innerHTML = `
      <div><div class="cs-sub">Mensualité estimée</div><div class="cs-mens">${new Intl.NumberFormat('fr-FR').format(Math.round(mensualite))} FCFA<span class="cs-sub">/mois</span></div></div>
      <div class="cs-detail">Montant emprunté : <b>${this.fmtPrice(amount)}</b><br>Total remboursé : <b>${this.fmtPrice(Math.round(total))}</b><br>Dont intérêts : <b>${this.fmtPrice(Math.round(interets))}</b> sur ${months} mois</div>`;
  },

  /* ---------- ADMIN : PARTENAIRES DU SIMULATEUR DE CRÉDIT ---------- */

  cpEmojiHTML(){
    return `<div class="bn-swatches bn-emojis" id="cpEmojiPick"><button type="button" class="bn-swatch bn-emoji bn-noicon" data-emoji="" title="Aucune icône — ne pas afficher d'emoji" onclick="App.cpSetEmoji('')">🚫</button>${this.BN_EMOJIS.map(e=>
      `<button type="button" class="bn-swatch bn-emoji" data-emoji="${e}" title="Utiliser ${e}" onclick="App.cpSetEmoji('${e}')">${e}</button>`
    ).join('')}</div>`;
  },
  cpSetEmoji(e){
    const input = document.getElementById('cp_icon');
    if(input) input.value = e;
    this.cpMarkEmoji();
  },
  cpMarkEmoji(){
    const input = document.getElementById('cp_icon');
    if(!input) return;
    const val = (input.value||'').trim();
    document.querySelectorAll('#cpEmojiPick .bn-emoji').forEach(btn=>btn.classList.toggle('sel', btn.dataset.emoji===val));
  },
  cpPreviewUpdate(){
    const c1 = (document.getElementById('cp_c1')?.value || '#1565C0').toLowerCase();
    const c2 = (document.getElementById('cp_c2')?.value || '#0B7A44').toLowerCase();
    const pv = document.getElementById('cpGradPreview');
    if(pv) pv.style.background = `linear-gradient(120deg,${c1},${c2})`;
    document.querySelectorAll('.bn-swatches[data-input="cp_c1"] .bn-swatch').forEach(b=>b.classList.toggle('sel', b.dataset.hex.toLowerCase()===c1));
    document.querySelectorAll('.bn-swatches[data-input="cp_c2"] .bn-swatch').forEach(b=>b.classList.toggle('sel', b.dataset.hex.toLowerCase()===c2));
  },

  adminCreditHTML(){
    const list = this.state.creditPartners || this.FALLBACK_CREDIT;
    const editing = this.state.cpEditorId;
    const isNew = editing==='new';
    const b = editing && !isNew ? (list.find(x=>x.id===editing)||{}) : {};
    const imgPreview = this.state.cpImgDraft || (editing && !isNew ? (b.img||'') : '');
    const editor = editing ? `
      <div class="detail-card" style="margin:12px 0 18px;">
        <h3 style="margin-top:0;">${isNew?'➕ Nouveau partenaire de crédit':'✏️ Modifier le partenaire'}</h3>
        <div class="adm-form-grid">
          <div class="form-row"><label>Nom du partenaire *</label><input type="text" id="cp_name" maxlength="40" value="${this.escapeHtml(b.name||'')}" placeholder="ex : MicroFin Afrique"></div>
          <div class="form-row"><label>Icône (emoji — liste, saisie libre ou 🚫 aucune)</label><input type="text" id="cp_icon" maxlength="8" value="${this.escapeHtml(b.icon||'')}" placeholder="ex : 🏦" oninput="App.cpMarkEmoji()">${this.cpEmojiHTML()}</div>
        </div>
        <div class="form-row"><label>Accroche commerciale (affichée dans le simulateur)</label><input type="text" id="cp_tagline" maxlength="160" value="${this.escapeHtml(b.tagline||'')}" placeholder="ex : Crédit auto dès 6,5 %, réponse en 48 h"></div>
        <div class="adm-form-grid">
          <div class="form-row"><label>Taux annuel (%)</label><input type="number" id="cp_rate" min="0" max="100" step="0.1" value="${b.rate!==undefined?b.rate:6.5}"></div>
          <div class="form-row"><label>Durée maximum (mois)</label><input type="number" id="cp_maxmonths" min="1" max="360" step="1" value="${b.maxMonths!==undefined?b.maxMonths:60}"></div>
          <div class="form-row"><label>Montant minimum (FCFA)</label><input type="number" id="cp_min" min="0" step="50000" value="${b.minAmount!==undefined?b.minAmount:100000}"></div>
          <div class="form-row"><label>Montant maximum (FCFA)</label><input type="number" id="cp_max" min="0" step="500000" value="${b.maxAmount!==undefined?b.maxAmount:50000000}"></div>
        </div>
        <div class="adm-form-grid">
          <div class="form-row"><label>Texte du bouton</label><input type="text" id="cp_cta" maxlength="30" value="${this.escapeHtml(b.cta||'')}" placeholder="ex : Demander un crédit"></div>
          <div class="form-row"><label>Lien du partenaire (https:// — facultatif)</label><input type="url" id="cp_link" value="${this.escapeHtml(b.link||'')}" placeholder="https://partenaire.sn"></div>
        </div>
        <div class="adm-form-grid">
          <div class="form-row"><label>Couleur 1 (marque)</label><input type="color" id="cp_c1" value="${this.escapeHtml(b.c1||'#1565C0')}" oninput="App.cpPreviewUpdate()">${this.bnSwatchesHTML('cp_c1')}</div>
          <div class="form-row"><label>Couleur 2</label><input type="color" id="cp_c2" value="${this.escapeHtml(b.c2||'#0B7A44')}" oninput="App.cpPreviewUpdate()">${this.bnSwatchesHTML('cp_c2')}</div>
        </div>
        <div class="form-row"><label>Aperçu de la marque (temps réel)</label><div class="bn-grad-preview" id="cpGradPreview" style="background:linear-gradient(120deg,${this.escapeHtml(b.c1||'#1565C0')},${this.escapeHtml(b.c2||'#0B7A44')})">Couleurs du partenaire</div></div>
        <div class="form-row"><label>Logo du partenaire (facultatif — remplace l'emoji)</label>
          <input type="file" accept="image/*" onchange="App.adminCreditPick(this)">
          <img id="cpImgPreview" src="${this.escapeHtml(imgPreview)}" class="adm-img-preview" style="${imgPreview?'':'display:none;'}" alt="">
          <div style="margin-top:6px;"><button class="btn-secondary" onclick="App.adminCreditRemoveImg()">Retirer le logo</button></div>
        </div>
        <div class="mod-actions" style="margin-top:14px;">
          <button class="btn-primary" onclick="App.adminCreditSave()">💾 Enregistrer</button>
          <button class="btn-secondary" onclick="App.adminCreditCancel()">Annuler</button>
        </div>
      </div>` : '';

    const rows = list.map((p,i)=>`
      <div class="adm-banner-item ${p.active?'':'is-off'}">
        <div class="adm-banner-preview" style="background:linear-gradient(120deg,${this.escapeHtml(p.c1||'#1565C0')},${this.escapeHtml(p.c2||'#0B7A44')})">${p.img?`<img src="${p.img}" alt="">`:(p.icon||'🏦')}</div>
        <div class="adm-banner-meta">
          <div class="adm-banner-name">${this.escapeHtml(p.name)}
            <span class="slot-pill rate">${String(p.rate).replace('.',',')}\u00a0% / an</span>
            <span class="slot-pill media">jusqu'à ${p.maxMonths} mois</span>
            ${p.active?'<span class="state-pill on">Actif</span>':'<span class="state-pill off">Inactif</span>'}
          </div>
          <div class="adm-banner-tag">${this.escapeHtml(p.tagline||'')}</div>
          <div class="adm-banner-link">💰 ${this.fmtPrice(p.minAmount)} → ${this.fmtPrice(p.maxAmount)}${p.link?` · 🔗 ${this.escapeHtml(p.link)}`:''}</div>
        </div>
        <div class="adm-banner-actions">
          <button title="Monter" ${i===0?'disabled':''} onclick="App.adminCreditMove('${p.id}',-1)">↑</button>
          <button title="Descendre" ${i===list.length-1?'disabled':''} onclick="App.adminCreditMove('${p.id}',1)">↓</button>
          <button title="${p.active?'Désactiver (retiré du simulateur)':'Activer'}" onclick="App.adminCreditToggle('${p.id}')">${p.active?'⏸ Désactiver':'▶ Activer'}</button>
          <button onclick="App.adminCreditEdit('${p.id}')">✏️ Modifier</button>
          <button class="reject" onclick="App.adminCreditDelete('${p.id}')">🗑 Supprimer</button>
        </div>
      </div>`).join('');

    return `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
        <h3 style="margin:0;">🏦 Partenaires du simulateur de crédit</h3>
        <button class="btn-primary" onclick="App.adminCreditEdit('new')">➕ Ajouter un partenaire</button>
      </div>
      <p style="color:var(--text-muted);font-size:12.5px;">Ces partenaires s'affichent en sponsors dans le simulateur de crédit des annonces <b>Immobilier</b> et <b>Véhicules</b>. Le premier partenaire actif de la liste est sélectionné par défaut ; les visiteurs peuvent changer de partenaire directement dans le simulateur.</p>
      ${this.adminConfigErrorHTML()}
      ${editor}
      ${rows || '<div class="empty-state"><p>Aucun partenaire de crédit. Ajoutez-en un pour activer le simulateur.</p></div>'}`;
  },

  adminCreditEdit(id){
    this.state.cpEditorId = id;
    if(id && id!=='new'){
      const list = this.state.creditPartners || this.FALLBACK_CREDIT;
      const b = list.find(x=>x.id===id) || {};
      this.state.cpImgDraft = b.img || null;
    } else this.state.cpImgDraft = null;
    this.renderAdmin('credit');
    this.cpMarkEmoji();
    this.cpPreviewUpdate();
  },
  adminCreditCancel(){
    this.state.cpEditorId = null;
    this.state.cpImgDraft = null;
    this.renderAdmin('credit');
  },
  adminCreditPick(input){
    const f = input.files && input.files[0];
    if(!f) return;
    if(!f.type.startsWith('image/')){ this.toast('Choisissez une image (PNG, JPG…).'); return; }
    if(f.size > 660_000){ this.toast('Image trop lourde (max ~650 Ko).'); return; }
    const reader = new FileReader();
    reader.onload = ()=>{
      this.state.cpImgDraft = String(reader.result);
      const pv = document.getElementById('cpImgPreview');
      if(pv){ pv.src=this.state.cpImgDraft; pv.style.display=''; }
      this.toast('Logo prêt — cliquez sur Enregistrer.');
    };
    reader.readAsDataURL(f);
  },
  adminCreditRemoveImg(){
    this.state.cpImgDraft = '';
    const pv = document.getElementById('cpImgPreview');
    if(pv){ pv.src=''; pv.style.display='none'; }
  },
  async adminCreditSave(){
    const name = (document.getElementById('cp_name')?.value||'').trim();
    if(!name){ this.toast('Le nom du partenaire est obligatoire.'); return; }
    const body = {
      name,
      icon: (document.getElementById('cp_icon')?.value||'').trim() || '🏦',
      tagline: (document.getElementById('cp_tagline')?.value||'').trim(),
      rate: Number(document.getElementById('cp_rate')?.value)||0,
      maxMonths: parseInt(document.getElementById('cp_maxmonths')?.value,10)||60,
      minAmount: parseInt(document.getElementById('cp_min')?.value,10)||0,
      maxAmount: parseInt(document.getElementById('cp_max')?.value,10)||0,
      cta: (document.getElementById('cp_cta')?.value||'').trim()||'Demander un crédit',
      link: (document.getElementById('cp_link')?.value||'').trim(),
      c1: document.getElementById('cp_c1')?.value||'#1565C0',
      c2: document.getElementById('cp_c2')?.value||'#0B7A44'
    };
    if(this.state.cpImgDraft!==null) body.img = this.state.cpImgDraft==='' ? null : this.state.cpImgDraft;
    if(!this.state.adminToken){ this.toast('Session expirée — reconnectez-vous à votre espace admin.'); return; }
    this.clearAdminConfigError();
    const isEdit = this.state.cpEditorId && this.state.cpEditorId!=='new';
    try{
      if(this.isDirectSupabaseReady()){
        const current = Array.isArray(this.state.creditPartners) ? [...this.state.creditPartners] : this.FALLBACK_CREDIT.map(p=>({...p}));
        const targetId = isEdit ? this.state.cpEditorId : this.sbGenId('cp');
        const idx = current.findIndex(x=>x.id===targetId);
        if(idx >= 0){
          current[idx] = { ...current[idx], ...body, id: targetId };
        } else {
          current.push({ ...body, id: targetId, active: true });
        }
        const payload = current.map((p, i)=>this.sbSerializeCreditPartner(p, i));
        const { ok, res, row } = await this.sbSaveAppConfig('credit_partners', payload);
        if(ok && Array.isArray(row.value)){
          this.state.creditPartners = row.value.map((p, i)=>this.sbMapCreditPartner({ ...p, sort_order: p.sort_order ?? i }));
          this.state.cpEditorId = null;
          this.state.cpImgDraft = null;
          this.toast(isEdit?'Partenaire crédit mis à jour dans Supabase ✅':'Partenaire crédit ajouté dans Supabase ✅');
          this.renderAdmin('credit');
          return;
        }
        if(!this.handleAdminRpcUnauthorized(res)){
          this.setAdminConfigError("⛔ Échec de l'enregistrement du partenaire crédit", this.formatAdminConfigErrorDetail(res), this.adminConfigFailureTip(res));
          this.adminRpcErrorToast(res, "Échec de l'enregistrement du partenaire");
        }
        return;
      }
      this.toast("Supabase n'est pas configuré.");
    }catch(e){
      this.setAdminConfigError("⛔ Erreur réseau Supabase", String(e?.message || e), "Vérifiez votre connexion internet et réessayez.");
      this.toast('Erreur réseau — réessayez.');
    }
  },
  async adminCreditToggle(id){
    const current = Array.isArray(this.state.creditPartners) ? [...this.state.creditPartners] : this.FALLBACK_CREDIT.map(p=>({...p}));
    const b = current.find(x=>x.id===id);
    if(!b) return;
    if(!this.state.adminToken){ this.toast('Session expirée — reconnectez-vous.'); return; }
    this.clearAdminConfigError();
    try{
      if(this.isDirectSupabaseReady()){
        const nextActive = !b.active;
        const payload = current.map((p, i)=>this.sbSerializeCreditPartner(p.id===id ? { ...p, active: nextActive } : p, i));
        const { ok, res, row } = await this.sbSaveAppConfig('credit_partners', payload);
        if(ok && Array.isArray(row.value)){
          this.state.creditPartners = row.value.map((p, i)=>this.sbMapCreditPartner({ ...p, sort_order: p.sort_order ?? i }));
          this.toast(nextActive?'Partenaire activé dans Supabase ✅':'Partenaire désactivé — retiré du simulateur.');
          this.renderAdmin('credit');
          return;
        }
        if(!this.handleAdminRpcUnauthorized(res)){
          this.setAdminConfigError("⛔ Échec de la modification du partenaire crédit", this.formatAdminConfigErrorDetail(res), this.adminConfigFailureTip(res));
          this.adminRpcErrorToast(res, 'Action impossible sur le partenaire');
        }
        return;
      }
      this.toast('Action impossible.');
    }catch(e){
      this.setAdminConfigError("⛔ Erreur réseau Supabase", String(e?.message || e), "Vérifiez votre connexion internet et réessayez.");
      this.toast('Erreur réseau — réessayez.');
    }
  },
  async adminCreditDelete(id){
    const current = Array.isArray(this.state.creditPartners) ? [...this.state.creditPartners] : this.FALLBACK_CREDIT.map(p=>({...p}));
    const b = current.find(x=>x.id===id);
    if(!confirm(`Supprimer le partenaire « ${b?b.name:'?'} » ?`)) return;
    if(!this.state.adminToken){ this.toast('Session expirée — reconnectez-vous.'); return; }
    this.clearAdminConfigError();
    try{
      if(this.isDirectSupabaseReady()){
        const payload = current.filter(x=>x.id!==id).map((p, i)=>this.sbSerializeCreditPartner(p, i));
        const { ok, res, row } = await this.sbSaveAppConfig('credit_partners', payload);
        if(ok && Array.isArray(row.value)){
          this.state.creditPartners = row.value.map((p, i)=>this.sbMapCreditPartner({ ...p, sort_order: p.sort_order ?? i }));
          this.toast('Partenaire supprimé de Supabase ✅');
          this.renderAdmin('credit');
          return;
        }
        if(!this.handleAdminRpcUnauthorized(res)){
          this.setAdminConfigError("⛔ Échec de la suppression du partenaire crédit", this.formatAdminConfigErrorDetail(res), this.adminConfigFailureTip(res));
          this.adminRpcErrorToast(res, 'Suppression du partenaire impossible');
        }
        return;
      }
      this.toast('Suppression impossible.');
    }catch(e){
      this.setAdminConfigError("⛔ Erreur réseau Supabase", String(e?.message || e), "Vérifiez votre connexion internet et réessayez.");
      this.toast('Erreur réseau — réessayez.');
    }
  },
  async adminCreditMove(id, dir){
    const list = Array.isArray(this.state.creditPartners) ? [...this.state.creditPartners] : this.FALLBACK_CREDIT.map(p=>({...p}));
    const i = list.findIndex(b=>b.id===id);
    const j = i+dir;
    if(i<0 || j<0 || j>=list.length) return;
    [list[i], list[j]] = [list[j], list[i]];
    if(!this.state.adminToken){ this.toast('Session expirée — reconnectez-vous.'); return; }
    this.clearAdminConfigError();
    try{
      if(this.isDirectSupabaseReady()){
        const payload = list.map((p, idx)=>this.sbSerializeCreditPartner(p, idx));
        const { ok, res, row } = await this.sbSaveAppConfig('credit_partners', payload);
        if(ok && Array.isArray(row.value)){
          this.state.creditPartners = row.value.map((p, idx)=>this.sbMapCreditPartner({ ...p, sort_order: p.sort_order ?? idx }));
          this.renderAdmin('credit');
          return;
        }
        if(!this.handleAdminRpcUnauthorized(res)){
          this.setAdminConfigError("⛔ Échec de la réorganisation des partenaires crédit", this.formatAdminConfigErrorDetail(res), this.adminConfigFailureTip(res));
          this.adminRpcErrorToast(res, 'Réorganisation impossible');
        }
        return;
      }
    }catch(e){
      this.setAdminConfigError("⛔ Erreur réseau Supabase", String(e?.message || e), "Vérifiez votre connexion internet et réessayez.");
      this.toast('Erreur réseau — réessayez.');
    }
  },

  /* ---------- ADMIN : ONGLET SITE & FOOTER ---------- */
  initSiteFooterDraft(force){
    if(this.state.footerPagesDraft && !force) return;
    const s = this.state.siteSettings || this.FALLBACK_SITE;
    const saved = s.footerPages || {};
    const draft = {};
    this.FOOTER_PAGES_DEF.forEach(p=>{
      const cur = saved[p.key];
      draft[p.key] = {
        title: (cur && cur.title && cur.title.trim()) ? cur.title : p.title,
        content: (cur && typeof cur.content === 'string' && cur.content.trim()) ? cur.content : p.content,
        updatedAt: (cur && cur.updatedAt) ? cur.updatedAt : ''
      };
    });
    this.state.footerPagesDraft = draft;
    if(!this.state.activeFooterPageKey || !this.FOOTER_PAGES_DEF.some(p=>p.key===this.state.activeFooterPageKey)){
      this.state.activeFooterPageKey = 'a-propos';
    }
  },
  adminSiteCollectActivePage(){
    const key = this.state.activeFooterPageKey;
    if(!key) return;
    this.initSiteFooterDraft(false);
    const titleEl = document.getElementById('ss_page_title');
    const contentEl = document.getElementById('ss_page_content');
    if(titleEl || contentEl){
      this.state.footerPagesDraft[key] = {
        ...(this.state.footerPagesDraft[key] || {}),
        title: titleEl ? titleEl.value.trim() : (this.state.footerPagesDraft[key]?.title || ''),
        content: contentEl ? contentEl.value : (this.state.footerPagesDraft[key]?.content || '')
      };
    }
  },
  adminSiteCaptureFormDraft(){
    const s = this.state.siteFormDraft || {};
    const nameEl = document.getElementById('ss_logoName');
    const aboutEl = document.getElementById('ss_about');
    const contactEl = document.getElementById('ss_contact');
    const copyEl = document.getElementById('ss_copyright');
    const gpVisEl = document.getElementById('ss_gp_visible');
    const gpUrlEl = document.getElementById('ss_gp_url');
    const asVisEl = document.getElementById('ss_as_visible');
    const asUrlEl = document.getElementById('ss_as_url');
    const social = { ...(s.social || {}) };
    this.FOOTER_PRIMARY_SOCIALS.forEach(k=>{
      const el = document.getElementById('ss_soc_'+k);
      if(el) social[k] = el.value.trim();
    });
    this.state.siteFormDraft = {
      logoName: nameEl ? nameEl.value : s.logoName,
      footerAbout: aboutEl ? aboutEl.value : s.footerAbout,
      footerContact: contactEl ? contactEl.value : s.footerContact,
      copyright: copyEl ? copyEl.value : s.copyright,
      googlePlayVisible: gpVisEl ? gpVisEl.checked : s.googlePlayVisible,
      googlePlayUrl: gpUrlEl ? gpUrlEl.value.trim() : s.googlePlayUrl,
      appStoreVisible: asVisEl ? asVisEl.checked : s.appStoreVisible,
      appStoreUrl: asUrlEl ? asUrlEl.value.trim() : s.appStoreUrl,
      social
    };
  },
  adminSiteSelectPage(key){
    if(!this.FOOTER_PAGES_DEF.some(p=>p.key===key)) return;
    this.adminSiteCollectActivePage();
    this.adminSiteCaptureFormDraft();
    this.state.activeFooterPageKey = key;
    this.renderAdmin('site');
  },
  adminSiteResetPage(){
    const key = this.state.activeFooterPageKey;
    const def = this.FOOTER_PAGES_DEF.find(p=>p.key===key);
    if(!def) return;
    if(!confirm(`Réinitialiser la page « ${def.label} » avec le texte par défaut Airbubess ?`)) return;
    this.adminSiteCaptureFormDraft();
    this.initSiteFooterDraft(false);
    this.state.footerPagesDraft[key] = { title: def.title, content: def.content, updatedAt: '' };
    this.toast(`Texte par défaut restauré pour « ${def.label} » — cliquez sur Enregistrer pour publier.`);
    this.renderAdmin('site');
  },
  adminSitePreviewPage(){
    const key = this.state.activeFooterPageKey || 'a-propos';
    this.adminSiteCollectActivePage();
    const d = this.state.footerPagesDraft?.[key];
    if(!d) return;
    const def = this.FOOTER_PAGES_DEF.find(p=>p.key===key) || { icon:'📄', label:d.title };
    const modal = document.getElementById('modalRoot');
    if(!modal) return;
    modal.innerHTML = `<div class="modal-backdrop" onclick="if(event.target===this)App.closeModal()">
      <div class="modal" style="max-width:740px;max-height:85vh;overflow:auto;">
        <div class="modal-head"><h3>Aperçu : ${def.icon} ${this.escapeHtml(d.title || def.label)}</h3><button class="modal-close" onclick="App.closeModal()">✕</button></div>
        <div class="info-page" style="box-shadow:none;border:none;padding:10px 0;">
          ${this.formatFooterPageContent(d.content || '')}
        </div>
      </div>
    </div>`;
  },
  adminSiteHTML(){
    const s = this.state.siteSettings || this.FALLBACK_SITE;
    const ma = this.normalizeMobileApps(s.mobileApps);
    const fd = this.state.siteFormDraft || {};
    const draftLogo = this.state.siteLogoDraft;
    const logoSrc = (draftLogo !== null && draftLogo !== undefined) ? (draftLogo || '/logo.png') : (s.logoImg || '/logo.png');
    this.initSiteFooterDraft(false);
    const activeKey = this.state.activeFooterPageKey;
    const activeDef = this.FOOTER_PAGES_DEF.find(p=>p.key===activeKey) || this.FOOTER_PAGES_DEF[0];
    const activeDraft = this.state.footerPagesDraft[activeDef.key] || { title: activeDef.title, content: activeDef.content };

    const logoNameVal = fd.logoName !== undefined ? fd.logoName : (s.logoName||'');
    const aboutVal = fd.footerAbout !== undefined ? fd.footerAbout : (s.footerAbout||'');
    const contactVal = fd.footerContact !== undefined ? fd.footerContact : (s.footerContact||'');
    const copyVal = fd.copyright !== undefined ? fd.copyright : (s.copyright||'');
    const gpVis = fd.googlePlayVisible !== undefined ? fd.googlePlayVisible : ma.googlePlayVisible;
    const gpUrl = fd.googlePlayUrl !== undefined ? fd.googlePlayUrl : ma.googlePlayUrl;
    const asVis = fd.appStoreVisible !== undefined ? fd.appStoreVisible : ma.appStoreVisible;
    const asUrl = fd.appStoreUrl !== undefined ? fd.appStoreUrl : ma.appStoreUrl;

    const socialMeta = [
      { key:'facebook', label:'Facebook', ph:'https://www.facebook.com/votre-page' },
      { key:'x', label:'X (Twitter)', ph:'https://x.com/votre-compte' },
      { key:'instagram', label:'Instagram', ph:'https://www.instagram.com/votre-compte' },
      { key:'youtube', label:'YouTube', ph:'https://www.youtube.com/@votre-chaine' },
      { key:'linkedin', label:'LinkedIn', ph:'https://www.linkedin.com/company/votre-page' }
    ];
    const socialRows = socialMeta.map(n=>{
      const val = (fd.social && fd.social[n.key] !== undefined) ? fd.social[n.key] : ((s.social||{})[n.key]||'');
      return `<div class="form-row"><label>${n.label}</label><input type="url" id="ss_soc_${n.key}" value="${this.escapeHtml(val)}" placeholder="${n.ph}" autocomplete="off" spellcheck="false"></div>`;
    }).join('');

    const groups = ['Plateforme','Assistance','Légal','Professionnels'];
    const pageSelectorHTML = groups.map(g=>{
      const btns = this.FOOTER_PAGES_DEF.filter(p=>p.group===g).map(p=>`
        <button type="button" class="${p.key===activeDef.key?'btn-primary':'btn-secondary'}" style="font-size:12px;padding:6px 10px;" onclick="App.adminSiteSelectPage('${p.key}')">${p.icon} ${this.escapeHtml(p.label)}</button>`).join('');
      return `<div style="margin-bottom:8px;">
        <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--text-muted);margin-bottom:4px;">${g}</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">${btns}</div>
      </div>`;
    }).join('');

    return `
      <h3 style="margin-top:0;">🎨 Identité du site & pied de page complet</h3>
      <p style="color:var(--text-muted);font-size:12.5px;">Modifiez le logo, les textes du pied de page, les boutons Google Play / App Store, les 5 réseaux sociaux et le contenu complet des 13 pages du footer. Chaque sauvegarde est enregistrée dans Supabase (<code>app_config</code>) et visible en direct par tous les visiteurs.</p>
      ${this.adminConfigErrorHTML()}
      <div class="detail-card">
        <h4 style="margin:0 0 10px;">🖼️ Logo & nom du site</h4>
        <div class="form-row"><label>Nom du site (en-tête, pied de page, onglet du navigateur et assistante)</label><input type="text" id="ss_logoName" maxlength="40" value="${this.escapeHtml(logoNameVal)}" placeholder="Airbubess"></div>
        <div class="form-row"><label>Logo du site (facultatif — image carrée recommandée, PNG/JPG, max ~900 Ko)</label>
          <div class="ss-logo-row">
            <img id="ssLogoPreview" src="${this.escapeHtml(logoSrc)}" class="ss-logo-preview" alt="Logo actuel">
            <div>
              <input type="file" accept="image/*" onchange="App.adminSitePick(this)">
              <div style="margin-top:6px;"><button type="button" class="btn-secondary" onclick="App.adminSiteRemoveLogo()">↩ Revenir au logo d'origine</button></div>
            </div>
          </div>
        </div>

        <h4 style="margin:20px 0 10px;">📝 Textes généraux du pied de page</h4>
        <div class="form-row"><label>Texte « à propos » (affiché sous le nom du site, 1re colonne du pied de page)</label><textarea id="ss_about" rows="3" maxlength="600" placeholder="ex : Airbubess est la plateforme de petites annonces qui connecte vendeurs et acheteurs partout au Sénégal…">${this.escapeHtml(aboutVal)}</textarea></div>
        <div class="form-row"><label>Contact (une ligne par coordonnée — affiché dans le footer et sur la page « Nous contacter »)</label><textarea id="ss_contact" rows="3" maxlength="400" placeholder="Téléphone : +221 77 000 00 00&#10;Email : contact@airbubess.sn&#10;Adresse : Dakar, Sénégal">${this.escapeHtml(contactVal)}</textarea></div>
        <div class="form-row"><label>Ligne de copyright (tout en bas du site)</label><input type="text" id="ss_copyright" maxlength="200" value="${this.escapeHtml(copyVal)}" placeholder="© 2026 Airbubess Sénégal — Tous droits réservés. La plateforme sénégalaise de petites annonces gratuites : immobilier, véhicules, emploi et services."></div>

        <h4 style="margin:20px 0 4px;">📱 Boutons Applications Mobiles (Google Play & App Store)</h4>
        <p style="color:var(--text-muted);font-size:12px;margin:4px 0 10px;">Affichez ou masquez chaque bouton. Si un bouton est affiché sans lien renseigné, le message « Application mobile bientôt disponible » s'affiche au clic.</p>
        <div class="adm-form-grid">
          <div class="form-row">
            <label class="checkbox-row"><input type="checkbox" id="ss_gp_visible" ${gpVis?'checked':''}> Afficher le bouton Google Play</label>
            <input type="url" id="ss_gp_url" value="${this.escapeHtml(gpUrl)}" placeholder="https://play.google.com/store/apps/details?id=..." autocomplete="off" spellcheck="false" style="margin-top:6px;">
          </div>
          <div class="form-row">
            <label class="checkbox-row"><input type="checkbox" id="ss_as_visible" ${asVis?'checked':''}> Afficher le bouton App Store</label>
            <input type="url" id="ss_as_url" value="${this.escapeHtml(asUrl)}" placeholder="https://apps.apple.com/app/..." autocomplete="off" spellcheck="false" style="margin-top:6px;">
          </div>
        </div>

        <h4 style="margin:20px 0 4px;">🔗 Réseaux sociaux (5 réseaux)</h4>
        <p style="color:var(--text-muted);font-size:12px;margin:4px 0 10px;">Renseignez l'URL complète (<code>https://…</code>) de vos pages officielles. Les liens s'ouvrent dans un nouvel onglet. Sans aucune URL, les 5 icônes restent affichées en aperçu.</p>
        ${socialRows}

        <h4 style="margin:22px 0 4px;">📄 Pages du pied de page (13 pages éditables)</h4>
        <p style="color:var(--text-muted);font-size:12px;margin:4px 0 10px;">Choisissez une page ci-dessous pour modifier son titre et son contenu complet. Mise en forme simple : commencez une ligne par <code>## </code> pour un sous-titre, par <code>- </code> pour une puce, et laissez une ligne vide entre deux paragraphes.</p>
        ${pageSelectorHTML}
        <div style="background:#F8FAFC;border:1px solid var(--border);border-radius:10px;padding:14px;margin-top:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <b style="font-size:14px;">${activeDef.icon} Édition : ${this.escapeHtml(activeDef.label)}</b>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn-secondary" style="font-size:12px;padding:5px 10px;" onclick="App.adminSitePreviewPage()">👁 Aperçu</button>
              <button type="button" class="btn-secondary" style="font-size:12px;padding:5px 10px;" onclick="App.adminSiteResetPage()">↺ Texte par défaut</button>
            </div>
          </div>
          <div class="form-row"><label>Titre affiché en haut de la page</label><input type="text" id="ss_page_title" maxlength="140" value="${this.escapeHtml(activeDraft.title||activeDef.title)}"></div>
          <div class="form-row"><label>Contenu complet de la page</label><textarea id="ss_page_content" rows="12" maxlength="20000" style="font-family:inherit;line-height:1.55;">${this.escapeHtml(activeDraft.content||'')}</textarea></div>
        </div>

        <div class="mod-actions" style="margin-top:18px;">
          <button type="button" class="btn-primary" id="btnSaveSiteFooter" onclick="App.adminSiteSave()">💾 Enregistrer Site & Footer dans Supabase</button>
        </div>
      </div>`;
  },
  adminSitePick(input){
    const f = input.files && input.files[0];
    if(!f) return;
    if(!f.type.startsWith('image/')){ this.toast('Choisissez une image (PNG, JPG…).'); return; }
    if(f.size > 900_000){ this.toast('Image trop lourde (max ~900 Ko).'); return; }
    const reader = new FileReader();
    reader.onload = ()=>{
      this.state.siteLogoDraft = String(reader.result);
      const pv = document.getElementById('ssLogoPreview');
      if(pv) pv.src = this.state.siteLogoDraft;
      this.toast('Logo prêt — cliquez sur Enregistrer.');
    };
    reader.readAsDataURL(f);
  },
  adminSiteRemoveLogo(){
    this.state.siteLogoDraft = '';
    const pv = document.getElementById('ssLogoPreview');
    if(pv) pv.src = '/logo.png';
  },
  async adminSiteSave(){
    this.adminSiteCollectActivePage();
    this.initSiteFooterDraft(false);

    const invalidUrls = [];
    const checkUrlField = (raw, label)=>{
      const v = String(raw || '').trim();
      if(!v) return '';
      const clean = this.sanitizeExternalUrl(v);
      if(!clean){ invalidUrls.push(label); return ''; }
      return clean;
    };

    const social = {};
    this.FOOTER_PRIMARY_SOCIALS.forEach(k=>{
      const raw = document.getElementById('ss_soc_'+k)?.value || '';
      const meta = this.FOOTER_SOCIALS.find(x=>x.key===k);
      social[k] = checkUrlField(raw, meta ? meta.label : k);
    });
    const googlePlayUrl = checkUrlField(document.getElementById('ss_gp_url')?.value || '', 'Google Play');
    const appStoreUrl = checkUrlField(document.getElementById('ss_as_url')?.value || '', 'App Store');

    if(invalidUrls.length){
      const msg = `URL invalide pour : ${invalidUrls.join(', ')}. Utilisez une adresse commençant par https:// ou http://.`;
      this.setAdminConfigError('⛔ Lien invalide', msg, 'Corrigez les URLs indiquées puis cliquez à nouveau sur Enregistrer.');
      this.toast(msg);
      return;
    }

    const body = {
      logoName: (document.getElementById('ss_logoName')?.value||'').trim() || 'Airbubess',
      footerAbout: (document.getElementById('ss_about')?.value||'').trim(),
      footerContact: (document.getElementById('ss_contact')?.value||'').trim(),
      copyright: (document.getElementById('ss_copyright')?.value||'').trim() || '© 2026 Airbubess Sénégal — Tous droits réservés. La plateforme sénégalaise de petites annonces gratuites : immobilier, véhicules, emploi et services.',
      social,
      mobileApps: {
        google_play_url: googlePlayUrl,
        google_play_visible: Boolean(document.getElementById('ss_gp_visible')?.checked),
        app_store_url: appStoreUrl,
        app_store_visible: Boolean(document.getElementById('ss_as_visible')?.checked)
      }
    };

    const nowIso = new Date().toISOString();
    const curPages = (this.state.siteSettings && this.state.siteSettings.footerPages) || {};
    const footerPagesPayload = {};
    this.FOOTER_PAGES_DEF.forEach(def=>{
      const d = this.state.footerPagesDraft?.[def.key];
      const title = String((d && d.title) || def.title).trim().slice(0, 140) || def.title;
      const content = String((d && typeof d.content === 'string') ? d.content : def.content).slice(0, 20000);
      const prev = curPages[def.key];
      const unchanged = prev && prev.title === title && prev.content === content;
      footerPagesPayload[def.key] = {
        title,
        content,
        updated_at: unchanged && prev.updatedAt ? prev.updatedAt : nowIso
      };
    });

    const overrides = {
      logo_name: body.logoName.slice(0, 60),
      footer_about: body.footerAbout.slice(0, 600),
      footer_contact: body.footerContact.slice(0, 400),
      copyright: body.copyright.slice(0, 200),
      social: body.social,
      mobile_apps: body.mobileApps,
      footer_pages: footerPagesPayload
    };
    if(this.state.siteLogoDraft !== null && this.state.siteLogoDraft !== undefined){
      overrides.logo_img = this.state.siteLogoDraft === '' ? null : this.state.siteLogoDraft;
    }
    if(!this.state.adminToken){ this.toast('Session expirée — reconnectez-vous à votre espace admin.'); return; }
    this.clearAdminConfigError();
    const btn = document.getElementById('btnSaveSiteFooter');
    if(btn){ btn.disabled = true; btn.textContent = '⏳ Enregistrement…'; }
    try{
      if(this.isDirectSupabaseReady()){
        const payload = this.sbSerializeSiteSettings(overrides);
        const { ok, res, row } = await this.sbSaveAppConfig('site_settings', payload);
        if(ok && row.value && typeof row.value === 'object'){
          this.sbApplySiteSettingsRow(row.value);
          this.state.siteLogoDraft = null;
          this.state.siteFormDraft = null;
          this.state.footerPagesDraft = null;
          this.toast('Site & Footer enregistrés dans Supabase ✅');
          this.renderAdmin('site');
          return;
        }
        if(!this.handleAdminRpcUnauthorized(res)){
          this.setAdminConfigError("⛔ Échec de l'enregistrement Site & Footer", this.formatAdminConfigErrorDetail(res), this.adminConfigFailureTip(res));
          this.adminRpcErrorToast(res, "Échec de l'enregistrement Site & Footer");
        }
        return;
      }
      this.toast("Supabase n'est pas configuré.");
    }catch(e){
      this.setAdminConfigError("⛔ Erreur réseau Supabase", String(e?.message || e), "Vérifiez votre connexion internet et réessayez.");
      this.toast('Erreur réseau — réessayez.');
    }finally{
      if(btn){ btn.disabled = false; btn.textContent = '💾 Enregistrer Site & Footer dans Supabase'; }
    }
  },

  /* ---------- ADMIN : BANNIÈRE CHAÎNES YOUTUBE ---------- */
  ytDraftInit(){
    if(this.state.ytDraft) return;
    const vb = (this.state.siteSettings && this.state.siteSettings.videoBanner) || this.FALLBACK_SITE.videoBanner;
    this.state.ytDraft = {
      active: vb.active!==false,
      title: vb.title||'',
      subtitle: vb.subtitle||'',
      channels: (vb.channels||[]).map(c=>({ ...c })),
      videos: (vb.videos||[]).map(v=>({ ...v }))
    };
  },
  /* Relit les champs du DOM dans le brouillon (avant toute action qui re-rend l'onglet) */
  ytCollect(){
    const d = this.state.ytDraft;
    if(!d) return d;
    const act = document.getElementById('yt_active');
    if(act) d.active = act.checked;
    const t = document.getElementById('yt_title');
    if(t) d.title = t.value.trim();
    const st = document.getElementById('yt_subtitle');
    if(st) d.subtitle = st.value.trim();
    document.querySelectorAll('.yt-row').forEach(row=>{
      const id = row.getAttribute('data-yt-id');
      const c = d.channels.find(x=>x.id===id);
      if(!c) return;
      const n = row.querySelector('.yt-name');
      if(n) c.name = n.value.trim();
      const u = row.querySelector('.yt-url');
      if(u) c.url = u.value.trim();
    });
    if(!Array.isArray(d.videos)) d.videos = [];
    document.querySelectorAll('.ytv-row').forEach(row=>{
      const id = row.getAttribute('data-ytv-id');
      const v = d.videos.find(x=>x.id===id);
      if(!v) return;
      const t = row.querySelector('.ytv-title');
      if(t) v.title = t.value.trim();
    });
    return d;
  },
  adminYouTubeHTML(){
    this.ytDraftInit();
    const d = this.state.ytDraft;
    const rows = d.channels.map(c=>`
        <div class="yt-row" data-yt-id="${this.escapeHtml(c.id)}">
          ${c.img?`<img class="yt-thumb" src="${c.img}" alt="">`:`<span class="yt-thumb-ph">📺</span>`}
          <div class="yt-fields">
            <input type="text" class="yt-name" maxlength="60" placeholder="Nom de la chaîne (ex : Airbubess TV)" value="${this.escapeHtml(c.name||'')}">
            <input type="url" class="yt-url" maxlength="300" placeholder="https://www.youtube.com/@votre-chaine" value="${this.escapeHtml(c.url||'')}" spellcheck="false">
            <div class="yt-file-row">
              <input type="file" accept="image/*" onchange="App.adminYtPickImg('${this.escapeHtml(c.id)}', this)">
              ${c.img?`<button type="button" class="btn-secondary" onclick="App.adminYtRemoveImg('${this.escapeHtml(c.id)}')">Retirer l'image</button>`:`<span style="color:var(--text-muted);font-size:11.5px;">Logo de la chaîne (facultatif, max ~900 Ko)</span>`}
            </div>
          </div>
          <div class="yt-actions">
            <button type="button" title="Monter" onclick="App.adminYtMove('${this.escapeHtml(c.id)}',-1)">↑</button>
            <button type="button" title="Descendre" onclick="App.adminYtMove('${this.escapeHtml(c.id)}',1)">↓</button>
            <button type="button" class="reject" title="Supprimer" onclick="App.adminYtRemove('${this.escapeHtml(c.id)}')">✕</button>
          </div>
        </div>`).join('');
    const vrows = d.videos.map(v=>`
        <div class="ytv-row" data-ytv-id="${this.escapeHtml(v.id)}">
          ${v.kind==='youtube'&&v.vid
            ?`<img class="ytv-thumb" src="${this.escapeHtml(v.thumb||this.ytThumbUrl(v.vid))}" alt="">`
            :v.src?`<video class="ytv-thumb" src="${this.escapeHtml(v.src)}" muted preload="metadata"></video>`
            :`<span class="ytv-thumb-ph">🎬</span>`}
          <div class="ytv-fields">
            <input type="text" class="ytv-title" maxlength="120" placeholder="Titre de la vidéo" value="${this.escapeHtml(v.title||'')}">
            <small>${v.kind==='youtube'?('🔗 YouTube — '+this.escapeHtml(v.vid)):('📁 Fichier téléversé — '+this.escapeHtml((v.src||'').split('/').pop()||''))}</small>
          </div>
          <div class="yt-actions">
            <button type="button" title="Monter" onclick="App.adminYtVideoMove('${this.escapeHtml(v.id)}',-1)">↑</button>
            <button type="button" title="Descendre" onclick="App.adminYtVideoMove('${this.escapeHtml(v.id)}',1)">↓</button>
            <button type="button" class="reject" title="Supprimer" onclick="App.adminYtVideoRemove('${this.escapeHtml(v.id)}')">✕</button>
          </div>
        </div>`).join('');
    return `
      <h3 style="margin-top:0;">▶️ Bannière Vidéos & Chaîne YouTube</h3>
      <p style="color:var(--text-muted);font-size:12.5px;">Cette bannière s'affiche en bas de la page d'accueil, en dessous de toutes les annonces. Vos vidéos (lien YouTube ou fichier téléversé) s'affichent en format vertical Shorts 9:16 (1080 × 1920 px), sur 4 colonnes — 2 sur mobile — et se lisent directement dans la bannière. Vous pouvez aussi référencer vos chaînes YouTube sous forme de cartes cliquables.</p>
      ${this.adminConfigErrorHTML()}
      <div class="detail-card">
        <div class="form-row">
          <label class="checkbox-row" style="display:flex;align-items:center;gap:8px;font-weight:700;"><input type="checkbox" id="yt_active" ${d.active?'checked':''}> Afficher la bannière YouTube sur la page d'accueil</label>
        </div>
        <div class="form-row"><label>Titre principal</label><input type="text" id="yt_title" maxlength="120" value="${this.escapeHtml(d.title)}" placeholder="Découvrez les nouvelles offres en vidéo"></div>
        <div class="form-row"><label>Sous-titre (facultatif)</label><input type="text" id="yt_subtitle" maxlength="200" value="${this.escapeHtml(d.subtitle)}" placeholder="ex : Visites, démonstrations et bons plans en vidéo"></div>
        <h4 style="margin:18px 0 8px;">🎬 Vidéos de la bannière (${d.videos.length}/24)</h4>
        <p style="color:var(--text-muted);font-size:12px;margin:0 0 10px;">Lien YouTube (watch, youtu.be, <b>shorts</b>…) ou fichier téléversé (MP4, WebM, OGG, MOV — max 60 Mo). Format optimal : vidéo verticale 9:16 (Shorts, 1080 × 1920 px). La première vidéo de la liste démarre automatiquement (son coupé) ; les autres se lancent au clic, avec le son.</p>
        <div class="ytv-add">
          <div class="ytv-add-row">
            <input type="url" id="ytv_link" maxlength="300" placeholder="Lien YouTube ou Shorts (ex : https://www.youtube.com/shorts/…)" spellcheck="false">
            <input type="text" id="ytv_link_title" maxlength="120" placeholder="Titre (facultatif)">
            <button type="button" class="btn-secondary" onclick="App.adminYtVideoAddLink()">＋ Ajouter le lien</button>
          </div>
          <div class="ytv-add-row">
            <input type="file" id="ytv_file" accept="video/*">
            <input type="text" id="ytv_up_title" maxlength="120" placeholder="Titre (facultatif)">
            <button type="button" class="btn-secondary" id="ytv_up_btn" onclick="App.adminYtVideoUpload()">⬆ Téléverser</button>
          </div>
          <div id="ytv_status" style="font-size:12px;color:var(--text-muted);min-height:16px;"></div>
        </div>
        ${vrows || '<p style="color:var(--text-muted);font-size:12.5px;margin:0 0 6px;">Aucune vidéo pour le moment — ajoutez un lien YouTube ou téléversez un fichier.</p>'}
        <h4 style="margin:18px 0 8px;">📺 Chaînes (${d.channels.length}/12)</h4>
        ${rows || '<p style="color:var(--text-muted);font-size:12.5px;margin:0 0 6px;">Aucune chaîne pour le moment — cliquez sur « Ajouter une chaîne ». Sans chaîne, la bannière affiche une carte unique « Retrouvez-nous sur YouTube » (lien du pied de page si renseigné).</p>'}
        <div class="mod-actions" style="margin-top:14px;flex-wrap:wrap;gap:10px;">
          <button class="btn-secondary" onclick="App.adminYtAddChannel()">➕ Ajouter une chaîne</button>
          <button class="btn-primary" onclick="App.adminYtSave()">💾 Enregistrer</button>
        </div>
      </div>`;
  },
  adminYtAddChannel(){
    this.ytDraftInit();
    this.ytCollect();
    if(this.state.ytDraft.channels.length>=12){ this.toast('Maximum 12 chaînes.'); return; }
    this.state.ytDraft.channels.push({ id:'yt_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6), name:'', url:'', img:null });
    this.renderAdmin('youtube');
  },
  adminYtRemove(id){
    if(!this.state.ytDraft) return;
    this.ytCollect();
    this.state.ytDraft.channels = this.state.ytDraft.channels.filter(c=>c.id!==id);
    this.renderAdmin('youtube');
  },
  adminYtMove(id, dir){
    const d = this.state.ytDraft;
    if(!d) return;
    this.ytCollect();
    const i = d.channels.findIndex(c=>c.id===id);
    const j = i+dir;
    if(i<0 || j<0 || j>=d.channels.length) return;
    [d.channels[i], d.channels[j]] = [d.channels[j], d.channels[i]];
    this.renderAdmin('youtube');
  },
  adminYtPickImg(id, input){
    const f = input.files && input.files[0];
    if(!f) return;
    if(!f.type.startsWith('image/')){ this.toast('Choisissez une image (PNG, JPG…).'); return; }
    if(f.size > 900_000){ this.toast('Image trop lourde (max ~900 Ko).'); return; }
    const reader = new FileReader();
    reader.onload = ()=>{
      this.ytCollect();
      const c = ((this.state.ytDraft||{}).channels||[]).find(x=>x.id===id);
      if(!c) return;
      c.img = String(reader.result);
      this.toast('Image prête — cliquez sur Enregistrer.');
      this.renderAdmin('youtube');
    };
    reader.readAsDataURL(f);
  },
  adminYtRemoveImg(id){
    if(!this.state.ytDraft) return;
    this.ytCollect();
    const c = this.state.ytDraft.channels.find(x=>x.id===id);
    if(c){ c.img = null; this.renderAdmin('youtube'); }
  },

  /* ---------- ADMIN : VIDÉOS DE LA BANNIÈRE (liens YouTube + fichiers) ---------- */
  adminYtVideoAddLink(){
    this.ytDraftInit();
    this.ytCollect();
    const d = this.state.ytDraft;
    const li = document.getElementById('ytv_link');
    const ti = document.getElementById('ytv_link_title');
    const vid = this.ytExtractId(li ? li.value : '');
    if(!vid){ this.toast('Lien YouTube invalide — ex : https://www.youtube.com/watch?v=XXXXXXXXXXX'); return; }
    if(d.videos.length>=24){ this.toast('Maximum 24 vidéos.'); return; }
    d.videos.push({ id:'ytv_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6), title:(ti&&ti.value.trim())||'Vidéo YouTube', kind:'youtube', vid, src:'', thumb:this.ytThumbUrl(vid) });
    this.renderAdmin('youtube');
  },
  adminYtVideoUpload(){
    const fi = document.getElementById('ytv_file');
    const ti = document.getElementById('ytv_up_title');
    const f = fi && fi.files && fi.files[0];
    if(!f){ this.toast("Choisissez d'abord un fichier vidéo."); return; }
    if(!f.type.startsWith('video/') && !/\.(mp4|webm|ogg|ogv|mov|m4v)$/i.test(f.name)){ this.toast('Format non pris en charge (MP4, WebM, OGG, MOV).'); return; }
    if(f.size > 60*1024*1024){ this.toast('Vidéo trop lourde (max 60 Mo).'); return; }
    const headers = this.adminHeaders();
    if(!headers){ this.toast('Session expirée — reconnectez-vous à votre espace admin.'); return; }
    const title = (ti&&ti.value.trim()) || f.name.replace(/\.[^.]+$/,'');
    const fd = new FormData(); fd.append('file', f);
    const btn = document.getElementById('ytv_up_btn');
    const st = document.getElementById('ytv_status');
    if(btn){ btn.disabled = true; btn.textContent = '⏳ 0 %'; }
    const xhr = new XMLHttpRequest();
    xhr.open('POST', '/api/upload-video');
    /* Uniquement Authorization : le navigateur doit définir lui-même le
       Content-Type multipart (boundary) — jamais application/json ici. */
    xhr.setRequestHeader('Authorization', headers.Authorization);
    xhr.upload.onprogress = e=>{ if(e.lengthComputable){ const p = Math.round(e.loaded/e.total*100); if(st) st.textContent = '⏳ Téléversement… '+p+' %'; if(btn) btn.textContent = '⏳ '+p+' %'; } };
    xhr.onload = ()=>{
      if(btn){ btn.disabled = false; btn.textContent = '⬆ Téléverser'; }
      if(st) st.textContent = '';
      let res = {}; try{ res = JSON.parse(xhr.responseText)||{}; }catch(e){}
      if(xhr.status===200 && res.ok){
        this.ytCollect();
        const d = this.state.ytDraft;
        if(d.videos.length>=24){ this.toast('Maximum 24 vidéos — fichier envoyé mais non ajouté.'); return; }
        d.videos.push({ id:'ytv_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6), title, kind:'upload', vid:'', src:res.url||'', thumb:res.thumb||null });
        if(fi) fi.value = '';
        if(ti) ti.value = '';
        this.toast('Vidéo téléversée ✅ — cliquez sur Enregistrer.');
        this.renderAdmin('youtube');
      } else if(xhr.status===401 || (res&&res.error==='unauthorized')){
        this.toast('Session expirée — reconnectez-vous.');
      } else if(res&&res.error==='too_large'){
        this.toast('Vidéo trop lourde (max 60 Mo).');
      } else if(res&&res.error==='bad_type'){
        this.toast('Format non pris en charge (MP4, WebM, OGG, MOV).');
      } else {
        this.toast('Échec du téléversement — réessayez.');
      }
    };
    xhr.onerror = ()=>{ if(btn){ btn.disabled=false; btn.textContent='⬆ Téléverser'; } if(st) st.textContent=''; this.toast('Erreur réseau — réessayez.'); };
    xhr.send(fd);
  },
  adminYtVideoRemove(id){
    const d = this.state.ytDraft;
    if(!d) return;
    this.ytCollect();
    const v = d.videos.find(x=>x.id===id);
    if(v && v.kind==='upload' && v.src){
      const headers = this.adminHeaders();
      const fname = (v.src||'').split('/').pop()||'';
      if(headers && fname) fetch('/api/upload-video?f='+encodeURIComponent(fname), { method:'DELETE', headers }).catch(()=>{});
    }
    d.videos = d.videos.filter(x=>x.id!==id);
    this.renderAdmin('youtube');
  },
  adminYtVideoMove(id, dir){
    const d = this.state.ytDraft;
    if(!d) return;
    this.ytCollect();
    const i = d.videos.findIndex(x=>x.id===id);
    const j = i+dir;
    if(i<0 || j<0 || j>=d.videos.length) return;
    [d.videos[i], d.videos[j]] = [d.videos[j], d.videos[i]];
    this.renderAdmin('youtube');
  },
  async adminYtSave(){
    const d = this.ytCollect();
    if(!d) return;
    const videoBanner = {
      active: d.active,
      title: d.title || 'Découvrez les nouvelles offres en vidéo',
      subtitle: d.subtitle,
      channels: d.channels.filter(c=>c.url).map(c=>({ id:c.id, name:c.name, url:c.url, img:c.img||null })),
      videos: d.videos.filter(v=>(v.kind==='youtube'&&v.vid)||(v.kind==='upload'&&v.src)).map(v=>({ id:v.id, title:v.title||'Vidéo', kind:v.kind, vid:v.vid||'', src:v.src||'', thumb:v.thumb||null }))
    };
    if(!this.state.adminToken){ this.toast('Session expirée — reconnectez-vous à votre espace admin.'); return; }
    this.clearAdminConfigError();
    try{
      if(this.isDirectSupabaseReady()){
        const payload = this.sbSerializeSiteSettings({ video_banner: videoBanner });
        const { ok, res, row } = await this.sbSaveAppConfig('site_settings', payload);
        if(ok && row.value && typeof row.value === 'object'){
          this.sbApplySiteSettingsRow(row.value);
          this.state.ytDraft = null;
          const h = location.hash.replace('#','');
          if(h==='' || h.startsWith('home')) this.renderHome(true);
          this.toast('Bannière YouTube enregistrée dans Supabase ✅');
          this.renderAdmin('youtube');
          return;
        }
        if(!this.handleAdminRpcUnauthorized(res)){
          this.setAdminConfigError("⛔ Échec de l'enregistrement YouTube", this.formatAdminConfigErrorDetail(res), this.adminConfigFailureTip(res));
          this.adminRpcErrorToast(res, "Échec de l'enregistrement YouTube");
        }
        return;
      }
      this.toast("Supabase n'est pas configuré.");
    }catch(e){
      this.setAdminConfigError("⛔ Erreur réseau Supabase", String(e?.message || e), "Vérifiez votre connexion internet et réessayez.");
      this.toast('Erreur réseau — réessayez.');
    }
  },

  /* ---------- PAGES INFO / LÉGALES DU FOOTER (13 pages éditables dans Supabase) ---------- */
  FOOTER_PAGES_DEF: [
    {
      key:'a-propos', group:'Plateforme', icon:'🌍', label:'À propos',
      title:'À propos d’Airbubess',
      content:`Airbubess est une plateforme sénégalaise de petites annonces qui met en relation acheteurs, vendeurs particuliers et professionnels dans les 14 régions du Sénégal (Dakar, Thiès, Saint-Louis, Kaolack, Ziguinchor, Touba et au-delà).

## Notre mission
Faciliter l'achat, la vente et la location de biens et services au quotidien grâce à un outil rapide, clair, gratuit pour les particuliers et adapté aux réalités locales (prix en FCFA, paiements mobiles Wave et Orange Money, échanges directs par téléphone ou messagerie).

## Ce que vous trouvez sur Airbubess
- Immobilier : location, vente d'appartements, maisons, terrains et locaux commerciaux.
- Véhicules : voitures d'occasion, motos, utilitaires, pièces détachées et services auto.
- High-tech, électroménager, mode, maison, emploi et services de proximité.
- Boutiques Pro dédiées aux commerçants, agences et entreprises au Sénégal.

## Une plateforme de confiance
Toutes les annonces déposées sont soumises à un contrôle avant mise en ligne afin de limiter les arnaques, les doublons et les contenus non conformes. Airbubess agit uniquement comme intermédiaire de mise en relation : les transactions se concluent directement entre acheteurs et vendeurs.`
    },
    {
      key:'comment-ca-marche', group:'Plateforme', icon:'⚙️', label:'Comment ça marche',
      title:'Comment ça marche ?',
      content:`Acheter ou vendre sur Airbubess est simple, rapide et accessible sur téléphone comme sur ordinateur.

## 1. Publier une annonce en quelques minutes
- Créez gratuitement votre compte avec votre numéro sénégalais ou votre email.
- Cliquez sur « + Déposer une annonce », sélectionnez la catégorie et la localisation (région, ville, quartier).
- Ajoutez un titre clair, un prix juste en FCFA, une description honnête et de belles photos.
- Validez : notre équipe de modération vérifie votre annonce avant publication.

## 2. Trouver la bonne offre
- Utilisez la barre de recherche, les catégories et les filtres par région ou budget.
- Consultez les détails de l'annonce et vérifiez le profil du vendeur.
- Contactez directement le vendeur par téléphone ou via la messagerie intégrée Airbubess.

## 3. Conclure en toute sécurité
- Convenez d'un rendez-vous dans un lieu public et fréquenté.
- Inspectez attentivement l'article (ou visitez le bien immobilier) avant tout paiement.
- Payez à la remise en espèces, par Wave ou par Orange Money après vérification.`
    },
    {
      key:'blog', group:'Plateforme', icon:'📰', label:'Blog',
      title:'Comment louer un appartement sans se faire arnaquer à Dakar en 2026 ?',
      content:`Trouver un logement à Dakar — que ce soit aux Almadies, à Mermoz, Sacré-Cœur, Parcelles Assainies, Ouakam ou Keur Massar — demande de la vigilance. Avec la forte demande immobilière au Sénégal, certains faux démarcheurs profitent de l'urgence des locataires. Voici les règles d'or pour louer en toute sécurité sur Airbubess Sénégal.

## 1. Ne versez jamais d'argent avant d'avoir visité le logement
C'est la règle la plus importante : aucun propriétaire sérieux ne vous demandera d'envoyer un acompte via Wave ou Orange Money pour « bloquer » un appartement avant une visite physique. Exigez toujours de voir le bien sur place, en journée, et vérifiez l'état de l'eau, de l'électricité (compteur Woyofal ou Senelec) et du voisinage.

## 2. Vérifiez l'identité du propriétaire ou le mandat de l'agence
Avant de signer un contrat de bail ou de verser une caution :
• Demandez la pièce d'identité du bailleur ou le registre de commerce de l'agence immobilière.
• Si vous passez par un courtier ou démarcheur, exigez la présence du propriétaire réel le jour de la signature et du paiement.

## 3. Respectez les règles légales de caution au Sénégal
Au Sénégal, la loi encadre strictement les sommes demandées à l'entrée dans un logement à usage d'habitation (généralement deux mois de caution maximum plus le mois en cours, selon les dispositions en vigueur). Demandez toujours un reçu signé mentionnant le montant versé, l'adresse exacte du bien et la date.

## 4. Privilégiez les annonces vérifiées sur Airbubess
Sur Airbubess, vous pouvez comparer gratuitement des dizaines d'offres de studios, appartements F2, F3, F4 et villas à Dakar et dans tout le Sénégal, discuter directement avec les annonceurs et signaler toute annonce suspecte en un clic.

👉 Consultez les dernières offres de location à Dakar sur Airbubess et trouvez votre futur logement en toute confiance.`
    },
    {
      key:'faq', group:'Assistance', icon:'❓', label:'FAQ',
      title:'FAQ — Questions fréquentes',
      content:`Retrouvez ici les réponses aux questions les plus posées sur Airbubess. Pour toute autre question, notre équipe reste disponible via la page « Nous contacter ».

## Comment déposer une annonce ?
Cliquez sur « + Déposer une annonce », choisissez la catégorie, remplissez les informations (titre, description, prix, photos, localisation) et validez. Votre annonce est examinée par notre équipe de modération avant publication.

## La publication d'annonces est-elle gratuite ?
Oui, déposer une annonce est gratuit sur Airbubess pour les particuliers. Des options de mise en avant (badge Urgent, badge Premium) et la Boutique Pro sont proposées pour renforcer la visibilité des vendeurs qui souhaitent vendre plus vite.

## Comment contacter un vendeur ?
Sur chaque annonce, utilisez « Afficher le numéro » pour appeler directement le vendeur ou « Contacter par message » pour discuter via la messagerie intégrée Airbubess.

## Qu'est-ce que la vitrine et l'Espace Annonceur ?
L'Espace Annonceur vous fournit un lien public vers votre vitrine présentant votre boutique et toutes vos annonces. Partagez ce lien directement sur WhatsApp, Facebook ou vos statuts.

## Pourquoi mon annonce est-elle « En attente » ou « Refusée » ?
Toute annonce est vérifiée avant publication. Si elle est refusée, le motif précis est indiqué dans « Mes annonces » (contenu interdit, suspicion de contrefaçon, prix incohérent…). Vous pouvez la corriger puis la redéposer.

## Comment signaler une arnaque ou un contenu suspect ?
Cliquez sur le bouton « Signaler cette annonce » présent sur chaque fiche. Notre équipe examine chaque signalement et retire rapidement les contenus frauduleux.

## Comment supprimer mon annonce ?
Dans Mon compte → Mes annonces, cliquez sur « Supprimer » sous l'annonce concernée. La suppression est définitive.`
    },
    {
      key:'conseils-securite', group:'Assistance', icon:'🛡️', label:'Conseils de sécurité',
      title:'Conseils de sécurité',
      content:`La sécurité de nos utilisateurs est une priorité. Appliquez systématiquement ces bonnes pratiques lors de vos transactions au Sénégal.

## Rencontrez toujours le vendeur en personne
- Privilégiez un lieu public, animé et en journée (centre commercial, station-service, place publique).
- Pour les montants importants (véhicules, immobilier, matériel professionnel), venez accompagné et vérifiez tous les documents officiels (carte grise, titre foncier, facture).

## Ne versez jamais d'avance sans vérification
- Ne payez jamais de frais de réservation, de transport ou de « déblocage » par Wave ou Orange Money à une personne que vous n'avez pas encore rencontrée.
- Méfiez-vous des prix anormalement bas ou des vendeurs qui se disent pressés ou à l'étranger.

## Vérifiez l'article avant paiement
- Testez les appareils électroniques, électroménagers ou véhicules sur place avant de conclure.
- Utilisez la messagerie intégrée Airbubess pour conserver une trace écrite de vos échanges.

## Signalez tout comportement suspect
Utilisez immédiatement le bouton « Signaler » présent sur l'annonce concernée afin que notre modération intervienne.`
    },
    {
      key:'securite-connexion', group:'Assistance', icon:'🔐', label:'Sécurité Connexion',
      title:'Sécurité Connexion',
      content:`Votre compte et vos échanges sont précieux. Voici les règles essentielles pour vous connecter en toute sécurité sur Airbubess.

## Ne partagez jamais vos identifiants ni codes
Votre mot de passe et vos codes de vérification sont strictement personnels. Un membre de l'équipe Airbubess ne vous les demandera JAMAIS par téléphone, SMS, WhatsApp ou email.

## Vérifiez toujours l'adresse du site
Avant de saisir vos identifiants, contrôlez que vous êtes bien sur l'adresse officielle d'Airbubess. Méfiez-vous des liens reçus par message qui imitent notre nom.

## Reconnaissez les tentatives d'hameçonnage (phishing)
Les messages alarmistes (« votre compte va être bloqué », « cliquez ici pour valider ») sont des tentatives d'arnaque. Ne cliquez jamais sur un lien douteux.

## Appareils partagés ou publics
Déconnectez-vous systématiquement après votre session sur un ordinateur partagé et n'enregistrez pas vos identifiants dans le navigateur.

## Activité inhabituelle
Si vous remarquez une connexion suspecte, changez immédiatement votre mot de passe et contactez notre équipe via la page « Nous contacter ».`
    },
    {
      key:'contact', group:'Assistance', icon:'✉️', label:'Nous contacter',
      title:'Nous contacter',
      content:`Notre équipe support est à votre écoute pour vous accompagner sur Airbubess : question sur une annonce, signalement, Boutique Pro, partenariat publicitaire ou demande liée à vos données personnelles.

## Horaires d'assistance
Du lundi au samedi, de 9h00 à 19h00 (heure de Dakar, GMT).

## Avant de nous écrire
Pour un traitement rapide, précisez :
- Votre nom et votre numéro de téléphone ou email de compte.
- Le titre ou le lien de l'annonce concernée (si applicable).
- Une description claire de votre demande ou capture d'écran du problème.

## Partenariats & publicité
Les entreprises, banques, assurances et annonceurs souhaitant apparaître sur les bannières sponsorisées ou le simulateur de crédit peuvent nous contacter via les coordonnées ci-dessous.`
    },
    {
      key:'conditions', group:'Légal', icon:'📜', label:'Conditions d’utilisation',
      title:'Conditions d’utilisation',
      content:`Les présentes Conditions d'utilisation régissent l'accès et l'usage de la plateforme Airbubess au Sénégal. En utilisant le site, vous acceptez ces conditions sans réserve.

## 1. Objet de la plateforme
Airbubess est une plateforme de petites annonces qui met en relation des vendeurs et des acheteurs au Sénégal. Airbubess n'est ni partie aux transactions, ni vendeur, ni transporteur : les contrats se concluent directement entre utilisateurs.

## 2. Inscription et compte
Vous vous engagez à fournir des informations exactes et à ne pas usurper l'identité d'un tiers. Un compte peut être suspendu en cas de fraude, d'abus ou de non-respect des présentes conditions.

## 3. Dépôt d'annonces
Seules les annonces conformes à la loi sénégalaise sont autorisées. Sont strictement interdits : les biens volés ou contrefaits, les espèces protégées, les stupéfiants, les armes, les contenus haineux ou pornographiques, et toute offre trompeuse. Chaque annonce est soumise à modération avant publication.

## 4. Transactions entre utilisateurs
Les prix, modalités de paiement et livraisons sont négociés directement entre vendeur et acheteur. Airbubess recommande la rencontre en lieu public et la vérification de l'article avant paiement.

## 5. Modération et sanctions
Airbubess se réserve le droit de refuser, masquer ou supprimer toute annonce non conforme, ainsi que de suspendre tout compte contrevenant, sans indemnité.

## 6. Responsabilité
Airbubess met tout en œuvre pour assurer la continuité du service mais ne saurait être tenu responsable des litiges commerciaux, de la qualité ou de la livraison des biens et services proposés par les utilisateurs.

## 7. Droit applicable
Les présentes conditions sont régies par le droit sénégalais. Tout litige relève des juridictions compétentes de Dakar.`
    },
    {
      key:'confidentialite', group:'Légal', icon:'🔒', label:'Politique de confidentialité',
      title:'Politique de confidentialité',
      content:`Airbubess attache une importance majeure à la protection de vos données personnelles.

## Données collectées
- Compte utilisateur : nom affiché, numéro de téléphone ou adresse email.
- Annonces déposées : titre, description, prix, photos et localisation (région, ville, quartier).
- Messagerie et sécurité : messages échangés sur la plateforme et données techniques nécessaires à la prévention des fraudes.

## Utilisation des données
Vos données servent uniquement à gérer votre compte, publier vos annonces, mettre en relation acheteurs et vendeurs, assurer la modération et améliorer le service. Airbubess ne vend ni ne loue vos données personnelles à des tiers.

## Partage et visibilité
Le contenu public de vos annonces est visible par tous les visiteurs. Votre numéro de téléphone n'est affiché aux acheteurs intéressés que sur action dédiée.

## Conservation et sécurité
Les données sont protégées par des mesures techniques adaptées (chiffrement des échanges, accès restreints, politiques de sécurité base de données). Elles sont conservées pendant la durée d'utilisation du compte puis supprimées selon les obligations légales.

## Vos droits (Loi n° 2008-12 du Sénégal)
Conformément à la législation sénégalaise sur la protection des données personnelles, vous disposez d'un droit d'accès, de rectification, d'opposition et de suppression de vos données via la page « Nous contacter ». Vous pouvez également saisir la Commission de protection des Données Personnelles (CDP).`
    },
    {
      key:'cookies', group:'Légal', icon:'🍪', label:'Politique en matière de cookies',
      title:'Politique en matière de cookies',
      content:`Cette page explique quels cookies et stockages locaux sont utilisés par Airbubess et comment les gérer depuis votre navigateur.

## Qu'est-ce qu'un cookie ?
Un cookie (ou stockage local) est un petit fichier enregistré sur votre téléphone ou ordinateur lors de votre visite. Il permet d'assurer le bon fonctionnement du site et de mémoriser vos préférences.

## Cookies strictement nécessaires
Airbubess utilise des stockages essentiels pour :
- Maintenir votre session utilisateur connectée.
- Mémoriser vos favoris et préférences d'affichage.
- Protéger la plateforme contre les abus et accès non autorisés.

## Mesure d'audience
Des statistiques globales et anonymisées peuvent être utilisées pour améliorer les performances et l'ergonomie de la plateforme.

## Gestion de vos préférences
Vous pouvez à tout moment bloquer ou supprimer les cookies depuis les paramètres de votre navigateur (Confidentialité / Sécurité). Le blocage des cookies essentiels peut toutefois perturber la connexion à votre compte.`
    },
    {
      key:'dsa', group:'Légal', icon:'⚖️', label:'Loi sur les services numériques',
      title:'Loi sur les services numériques',
      content:`Airbubess s'engage à maintenir un espace numérique sûr, transparent et respectueux de la réglementation applicable au Sénégal.

## Cadre légal de référence
Airbubess respecte les principes du Code du numérique sénégalais (loi n° 2008-12 du 25 janvier 2008 et ses textes d'application), les règles de cybersécurité et de protection des données personnelles, ainsi que les standards internationaux de transparence des plateformes en ligne.

## Signalement des contenus illicites
Chaque annonce comporte un outil de signalement simple. Les contenus manifestement illicites (arnaques, contrefaçons, produits interdits, discours haineux) sont traités en priorité et retirés dès vérification.

## Transparence de la modération
En cas de refus ou de retrait d'une annonce, l'annonceur est informé du motif précis et peut contacter le support pour demander un réexamen.

## Protection des mineurs et coopération
L'utilisation de la plateforme est réservée aux personnes majeures ou autorisées par un représentant légal. Airbubess coopère de bonne foi avec les autorités compétentes (ARTP, CDP, justice) dans le cadre légal.`
    },
    {
      key:'boutique-pro', group:'Professionnels', icon:'🏪', label:'Ouvrir une Boutique Pro',
      title:'Ouvrir une Boutique Pro',
      content:`Passez au niveau supérieur sur Airbubess avec un espace professionnel pensé pour les commerçants, agences immobilières, concessionnaires et prestataires au Sénégal.

## Les avantages de la Boutique Pro
- Un badge officiel « Pro » qui inspire immédiatement confiance aux acheteurs.
- Une page vitrine dédiée regroupant toutes vos annonces et votre présentation commerciale.
- Un lien facile à partager dans vos statuts WhatsApp, Facebook, Instagram ou sur vos cartes de visite.
- Une meilleure visibilité dans les résultats de recherche et sur la page d'accueil.

## Comment activer votre Boutique Pro ?
- Créez votre compte ou connectez-vous à votre espace personnel.
- Allez dans « Mon compte → Paramètres » et activez le mode Boutique Pro.
- Ajoutez la description de votre activité et commencez à publier vos offres.`
    },
    {
      key:'mise-en-avant', group:'Professionnels', icon:'🚀', label:'Options de mise en avant',
      title:'Options de mise en avant',
      content:`Multipliez les appels et messages sur vos annonces grâce aux options de visibilité Airbubess.

## Badge « Urgent »
Idéal pour vendre rapidement un bien, un véhicule ou un article en stock. Le badge attire immédiatement l'œil des acheteurs dans les listes et la recherche.

## Badge « Premium »
Votre annonce est mise en avant dans la section dédiée « Annonces Premium » tout en haut de la page d'accueil pour capter un maximum de visites qualifiées dès l'ouverture du site.

## Partenariats & bannières sponsorisées
Vous représentez une marque, une banque, un service de livraison ou une entreprise au Sénégal ? Diffusez vos campagnes dans les bannières partenaires de la page d'accueil ou dans le simulateur de crédit. Contactez notre équipe depuis la page « Nous contacter » pour obtenir nos tarifs.`
    }
  ],

  formatFooterPageContent(raw){
    const text = String(raw || '').replace(/\r\n/g, '\n').trim();
    if(!text) return '<p style="color:var(--text-muted);">Aucun contenu renseigné pour le moment.</p>';
    const blocks = text.split(/\n{2,}/);
    return blocks.map(block=>{
      const lines = block.split('\n').map(l=>l.trim()).filter(Boolean);
      if(!lines.length) return '';
      let html = '';
      let listItems = [];
      const flushList = ()=>{
        if(listItems.length){
          html += `<ul style="font-size:13.5px;line-height:1.75;color:#374151;margin:4px 0 10px 18px;padding:0;">${listItems.map(li=>`<li>${this.escapeHtml(li)}</li>`).join('')}</ul>`;
          listItems = [];
        }
      };
      for(const line of lines){
        if(line.startsWith('## ')){
          flushList();
          html += `<div class="info-section" style="margin-top:16px;"><h3>${this.escapeHtml(line.slice(3).trim())}</h3></div>`;
        } else if(line.startsWith('- ') || line.startsWith('• ')){
          listItems.push(line.slice(2).trim());
        } else {
          flushList();
          html += `<p style="font-size:13.5px;line-height:1.75;color:#374151;margin:0 0 8px;">${this.escapeHtml(line)}</p>`;
        }
      }
      flushList();
      return html;
    }).join('');
  },

  BLOG_EXTRA_ARTICLES: [
    {
      id: 'blog-immo-petite-cote-diamniadio',
      tag: '🏡 Immobilier & Investissement',
      readTime: '3 min de lecture',
      title: 'Immobilier à Mbour, Saly et Diamniadio : où investir et comment sécuriser son achat en 2026 ?',
      excerpt: "La Petite Côte (Saly, Mbour, Somone, Ngaparou) et le pôle urbain de Diamniadio attirent chaque année de plus en plus de familles, d'investisseurs et membres de la diaspora sénégalaise. Voici ce qu'il faut savoir avant d'acheter un terrain ou une villa.",
      content: `La Petite Côte (Saly, Mbour, Somone, Ngaparou) et le pôle urbain de Diamniadio attirent chaque année de plus en plus de familles, d'investisseurs et membres de la diaspora sénégalaise. Voici ce qu'il faut savoir avant d'acheter un terrain ou une villa.

## Pourquoi Diamniadio et la Petite Côte attirent autant ?
• Diamniadio et Sébikotane bénéficient du TER, de l'autoroute à péage et de la proximité immédiate de l'aéroport AIBD, ce qui en fait une zone stratégique pour l'habitation et les locaux professionnels.
• Saly, Somone et Mbour restent les destinations phares pour les résidences secondaires, la location saisonnière meublée et les projets touristiques.

## Les 4 documents à vérifier avant d'acheter un terrain au Sénégal
1. La nature juridique du terrain : vérifiez s'il s'agit d'un Titre Foncier (TF), d'un Bail ou d'une Délibération délivrée par la mairie.
2. Le plan de situation (Nicad) : faites vérifier les coordonnées du terrain auprès des services du cadastre ou d'un géomètre agréé pour éviter tout litige de limites.
3. L'état de droits réels : assurez-vous auprès de la conservation foncière que le terrain n'est ni hypothéqué ni déjà vendu à un tiers.
4. Le passage devant notaire : toute transaction immobilière importante doit être officialisée par un notaire pour sécuriser définitivement votre propriété.

👉 Trouvez votre terrain ou villa sur Airbubess Sénégal ou déposez votre recherche gratuitement.`,
      ctaLabel: '🌴 Voir les biens à Thiès / Petite Côte',
      ctaAction: "App.state.filters={category:'immobilier',subcategory:null,region:'Thiès',ville:null,quartier:null,minPrice:'',maxPrice:'',sort:'recent',query:'',gratuitOnly:false};App.go('listings')",
      secondaryLabel: '+ Déposer une recherche gratuite',
      secondaryAction: "App.go('post')"
    },
    {
      id: 'blog-voiture-occasion-senegal',
      tag: '🚗 Auto & Occasion',
      readTime: '3 min de lecture',
      title: "Acheter une voiture d'occasion au Sénégal : les 6 points essentiels à contrôler",
      excerpt: "Acheter un véhicule d'occasion à Dakar, Thiès ou Saint-Louis (berline, 4x4, SUV ou utilitaire) représente un investissement important. Que la voiture vienne d'un particulier ou d'un parc automobile, prenez le temps de vérifier ces points essentiels avant de conclure.",
      content: `Acheter un véhicule d'occasion à Dakar, Thiès ou Saint-Louis (berline, 4x4, SUV ou utilitaire) représente un investissement important. Que la voiture vienne d'un particulier ou d'un parc automobile, prenez le temps de vérifier ces 6 points avant de conclure.

## Les contrôles indispensables avant l'achat
1. L'état du moteur et de la boîte de vitesses : vérifiez l'absence de fumée anormale au démarrage à froid, testez le passage des vitesses et faites-vous accompagner par un mécanicien avec une valise de diagnostic.
2. La climatisation et le système de refroidissement : contrôlez le radiateur, le ventilateur et la fraîcheur de la clim, indispensables au Sénégal.
3. Les suspensions, pneus et freins : testez le véhicule sur route pour vérifier la tenue de route et l'usure des pneus.
4. Les papiers administratifs : exigez les originaux de la carte grise au nom du vendeur, la visite technique valide, l'attestation d'assurance et les papiers de dédouanement pour un véhicule venant de l'étranger.
5. Comparez les prix sur Airbubess avant de négocier afin de connaître le juste prix du marché.

👉 Parcourez les annonces auto et moto disponibles au Sénégal sur Airbubess ou déposez votre annonce gratuitement en moins de 2 minutes.`,
      ctaLabel: '🚗 Parcourir les voitures d’occasion',
      ctaAction: "App.state.filters={category:'vehicules',subcategory:'voitures',region:null,ville:null,quartier:null,minPrice:'',maxPrice:'',sort:'recent',query:'',gratuitOnly:false};App.go('listings')",
      secondaryLabel: '+ Déposer une annonce gratuite',
      secondaryAction: "App.go('post')"
    }
  ],

  toggleBlogArticle(articleId){
    const safeId = String(articleId || '').replace(/[^a-zA-Z0-9_-]/g, '');
    const body = document.getElementById('body-' + safeId);
    const btn = document.getElementById('btn-' + safeId);
    const card = document.getElementById('card-' + safeId);
    const excerpt = document.getElementById('excerpt-' + safeId);
    if(!body || !btn) return;
    const willOpen = body.hidden;
    body.hidden = !willOpen;
    if(excerpt) excerpt.hidden = willOpen;
    if(card) card.classList.toggle('is-open', willOpen);
    btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    btn.textContent = willOpen ? 'Réduire l’article ▲' : 'Lire l’article complet ▼';
  },

  renderInfoPage(pageId){
    const aliases = { 'a_propos':'a-propos', 'comment_ca_marche':'comment-ca-marche', 'securite':'conseils-securite', 'pro':'boutique-pro', 'boost':'mise-en-avant' };
    const key = aliases[pageId] || pageId;
    const def = this.FOOTER_PAGES_DEF.find(p=>p.key===key);
    if(!def){
      document.getElementById('app').innerHTML = `<div class="empty-state"><p>Page introuvable.</p><button class="btn-primary" onclick="App.go('home')">Retour à l'accueil</button></div>`;
      return;
    }
    const saved = (this.state.siteSettings && this.state.siteSettings.footerPages && this.state.siteSettings.footerPages[key]) || null;
    const title = (saved && saved.title && saved.title.trim()) ? saved.title.trim() : def.title;
    const content = (saved && typeof saved.content === 'string' && saved.content.trim()) ? saved.content : def.content;
    const updatedLabel = (saved && saved.updatedAt)
      ? (() => { try { return new Date(saved.updatedAt).toLocaleDateString('fr-FR', { year:'numeric', month:'long', day:'numeric' }); } catch(e){ return ''; } })()
      : '';

    if(key === 'blog'){
      const firstExcerpt = String(content || '').split(/\n{2,}/)[0] || '';
      const primaryCard = `
        <article class="blog-card is-open" id="card-blog-main">
          <div class="blog-meta">
            <span class="blog-tag">🏠 Location & Sécurité</span>
            <span>3 min de lecture</span>
          </div>
          <h2>${this.escapeHtml(title)}</h2>
          <p class="blog-excerpt" id="excerpt-blog-main" hidden>${this.escapeHtml(firstExcerpt)}</p>
          <button type="button" class="blog-toggle" id="btn-blog-main" aria-expanded="true" aria-controls="body-blog-main" onclick="App.toggleBlogArticle('blog-main')">Réduire l’article ▲</button>
          <div class="blog-body" id="body-blog-main">
            ${this.formatFooterPageContent(content)}
            <div class="blog-actions">
              <button type="button" class="btn-primary" onclick="App.state.filters={category:'immobilier',subcategory:'location-immobilier',region:'Dakar',ville:null,quartier:null,minPrice:'',maxPrice:'',sort:'recent',query:'',gratuitOnly:false};App.go('listings')">🏠 Voir les offres de location à Dakar</button>
            </div>
          </div>
        </article>`;

      const extraCards = this.BLOG_EXTRA_ARTICLES.map(art => `
        <article class="blog-card" id="card-${art.id}">
          <div class="blog-meta">
            <span class="blog-tag">${this.escapeHtml(art.tag)}</span>
            <span>${this.escapeHtml(art.readTime)}</span>
          </div>
          <h2>${this.escapeHtml(art.title)}</h2>
          <p class="blog-excerpt" id="excerpt-${art.id}">${this.escapeHtml(art.excerpt)}</p>
          <button type="button" class="blog-toggle" id="btn-${art.id}" aria-expanded="false" aria-controls="body-${art.id}" onclick="App.toggleBlogArticle('${art.id}')">Lire l’article complet ▼</button>
          <div class="blog-body" id="body-${art.id}" hidden>
            ${this.formatFooterPageContent(art.content)}
            <div class="blog-actions">
              <button type="button" class="btn-primary" onclick="${art.ctaAction}">${this.escapeHtml(art.ctaLabel)}</button>
              <button type="button" class="btn-secondary" onclick="${art.secondaryAction}">${this.escapeHtml(art.secondaryLabel)}</button>
            </div>
          </div>
        </article>`).join('');

      document.getElementById('app').innerHTML = `
        <div style="font-size:12.5px;color:var(--text-muted);margin:16px 0 4px;">
          <a onclick="App.go('home')" style="cursor:pointer;">Accueil</a> › <span>Blog & Conseils Airbubess</span>
        </div>
        <div class="info-page">
          <h1>${def.icon} Blog & Conseils Airbubess</h1>
          <p class="blog-subtitle">Guides pratiques, conseils anti-arnaque et astuces pour réussir vos projets immobiliers et automobiles au Sénégal.</p>
          <div class="blog-list">
            ${primaryCard}
            ${extraCards}
          </div>
          <div class="info-updated">${updatedLabel ? `Dernière mise à jour : ${this.escapeHtml(updatedLabel)} · ` : ''}<a onclick="App.go('home')" style="cursor:pointer;text-decoration:underline;">Retour à l'accueil</a></div>
        </div>`;
      return;
    }

    let extraHTML = '';
    if(key === 'contact'){
      const contactText = (this.state.siteSettings && this.state.siteSettings.footerContact || '').trim();
      if(contactText){
        extraHTML = `<div class="info-section"><h3>Coordonnées directes</h3><div style="background:#F8FAFC;border:1px solid var(--border);border-radius:10px;padding:12px 14px;font-size:13.5px;line-height:1.75;color:#1F2937;">${contactText.split(/\n+/).map(l=>`<div>${this.escapeHtml(l)}</div>`).join('')}</div></div>`;
      }
    } else if(key === 'boutique-pro'){
      extraHTML = `<div style="margin-top:18px;"><button class="btn-primary" onclick="App.go('post')">Déposer une annonce Pro</button></div>`;
    } else if(key === 'mise-en-avant'){
      extraHTML = `<div style="margin-top:18px;"><button class="btn-primary" onclick="App.go('info','contact')">Contacter l'équipe commerciale</button></div>`;
    }

    document.getElementById('app').innerHTML = `
      <div style="font-size:12.5px;color:var(--text-muted);margin:16px 0 4px;">
        <a onclick="App.go('home')" style="cursor:pointer;">Accueil</a> › <span>${this.escapeHtml(title)}</span>
      </div>
      <div class="info-page">
        <h1>${def.icon} ${this.escapeHtml(title)}</h1>
        ${this.formatFooterPageContent(content)}
        ${extraHTML}
        <div class="info-updated">${updatedLabel ? `Dernière mise à jour : ${this.escapeHtml(updatedLabel)} · ` : ''}<a onclick="App.go('home')" style="cursor:pointer;text-decoration:underline;">Retour à l'accueil</a></div>
      </div>`;
  },
  renderProInfo(){
    this.renderInfoPage('boutique-pro');
  },
  renderSafetyInfo(){
    this.renderInfoPage('conseils-securite');
  },

  /* ---------- ASSISTANTE IA (100 % côté client · Gemini 2.5 Flash + annonces Supabase) ---------- */
  AI_WELCOME(){
    return "Bonjour 👋 Bienvenue sur **Airbubess** ! Je suis votre assistant officiel.\nJe peux vous aider à **trouver une annonce**, **déposer une annonce**, **créer un compte**, **contacter un vendeur**, **éviter les arnaques** ou **ouvrir une Boutique Pro** (en français, wolof ou anglais).";
  },
  getGeminiApiKey(){
    const winCfg = (typeof window !== 'undefined' && window.__AIRBUBESS_CONFIG__) || {};
    const metaKey = document.querySelector('meta[name="gemini-api-key"]')?.getAttribute('content') || '';
    return String(winCfg.geminiApiKey || metaKey || '').trim();
  },
  aiNormalizeText(str){
    return String(str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  },
  aiFormatAdPrice(ad){
    if(ad.gratuit || !Number(ad.price)) return 'Gratuit';
    return `${Number(ad.price).toLocaleString('fr-FR')} FCFA`;
  },
  findRelevantApprovedAds(query, limit = 12){
    const validAds = (this.state.ads || []).filter(a => this.isPublicAd(a));
    if(!validAds.length) return { total: 0, matched: false, items: [] };
    const stopWords = new Set(['je','tu','il','elle','nous','vous','ils','un','une','des','le','la','les','de','du','d','et','ou','en','au','aux','sur','pour','par','avec','dans','mon','ma','mes','ton','ta','tes','que','qui','quoi','est','sont','avoir','veux','cherche','recherche','trouver','annonce','annonces','airbubess','bonjour','salut','bonsoir','merci','svp','plait','please','find','looking','for','the','and','want','need']);
    const tokens = this.aiNormalizeText(query)
      .split(/[^a-z0-9]+/)
      .filter(t => t.length >= 2 && !stopWords.has(t));

    if(tokens.length){
      const scored = validAds.map(ad => {
        const hayTitle = this.aiNormalizeText(ad.title);
        const hayMeta = this.aiNormalizeText([ad.category, ad.subcategory, ad.region, ad.ville, ad.quartier].join(' '));
        const hayDesc = this.aiNormalizeText(ad.description);
        let score = 0;
        for(const tok of tokens){
          if(hayTitle.includes(tok)) score += 5;
          if(hayMeta.includes(tok)) score += 3;
          if(hayDesc.includes(tok)) score += 1;
        }
        return { ad, score };
      }).filter(x => x.score > 0);

      if(scored.length){
        scored.sort((a,b) => (b.score - a.score) || ((b.ad.createdAt || 0) - (a.ad.createdAt || 0)));
        return { total: validAds.length, matched: true, items: scored.slice(0, limit).map(x => x.ad) };
      }
    }

    const recent = [...validAds].sort((a,b) => (b.createdAt || 0) - (a.createdAt || 0)).slice(0, Math.min(limit, 8));
    return { total: validAds.length, matched: false, items: recent };
  },
  buildAssistantAdsContext(query){
    const { total, matched, items } = this.findRelevantApprovedAds(query, 12);
    if(!total){
      return "Aucune annonce approuvée n'est chargée pour le moment.";
    }
    const header = matched
      ? `Annonces approuvées correspondant à la demande (${items.length} affichées sur ${total} en ligne) :`
      : `Exemples d'annonces approuvées récentes (${items.length} affichées sur ${total} en ligne) :`;
    const lines = items.map(ad => {
      const loc = [ad.quartier, ad.ville, ad.region].filter(Boolean).join(', ') || 'Sénégal';
      const cat = [ad.category, ad.subcategory].filter(Boolean).join(' / ');
      const desc = String(ad.description || '').replace(/\s+/g, ' ').trim().slice(0, 110);
      return `- [ID:${ad.id}] "${ad.title}" | Prix: ${this.aiFormatAdPrice(ad)} | Catégorie: ${cat} | Lieu: ${loc}${desc ? ' | Détails: ' + desc : ''}`;
    });
    return `${header}\n${lines.join('\n')}`;
  },
  AI_SYSTEM_PROMPT(adsContext){
    return [
      "Tu es l'assistant officiel d'Airbubess, la plateforme de petites annonces en ligne au Sénégal (immobilier, véhicules, emploi, services, électronique, mode, maison, etc.).",
      "Règles de réponse :",
      "- Réponds en français par défaut. Si le visiteur t'écrit en wolof ou en anglais, réponds naturellement dans cette même langue.",
      "- Sois chaleureux, clair, utile et concis (réponses courtes et faciles à lire sur mobile, listes à puces simples si utile).",
      "- N'invente JAMAIS de fausses annonces, de faux prix, de faux numéros de téléphone ou d'annonces non approuvées.",
      "- Lorsque tu cites une annonce réelle issue de la liste ci-dessous, tu peux ajouter le marqueur exact [[ad:ID]] juste après son nom pour afficher un bouton cliquable vers l'annonce.",
      "Ce que tu sais expliquer précisément sur Airbubess :",
      "1. Rechercher des annonces : utiliser la barre de recherche en haut (mot-clé + région) ou parcourir les catégories, ou te demander directement ce qu'ils cherchent.",
      "2. Créer un compte : cliquer sur « Se connecter » puis sur « Créer un compte », renseigner nom, téléphone, email et mot de passe, puis choisir Particulier ou Pro.",
      "3. Déposer une annonce étape par étape : se connecter (ou créer un compte), cliquer sur « + Déposer une annonce », choisir la catégorie et sous-catégorie, saisir le titre, le prix (ou cocher Gratuit), la région/ville/quartier, la description et les photos, puis cliquer sur « Publier l'annonce ».",
      "4. Modération avant publication : après l'envoi, l'annonce passe en statut « En attente » pour une vérification rapide par l'équipe Airbubess avant d'être publiée en ligne (afin de garder des annonces fiables et sans arnaque).",
      "5. Contacter un vendeur : ouvrir la fiche de l'annonce puis utiliser la messagerie interne, l'appel ou WhatsApp selon les coordonnées affichées.",
      "6. Conseils de sécurité (éviter les arnaques) : ne JAMAIS payer d'avance (ni Wave, ni Orange Money, ni acompte) avant d'avoir vu et vérifié le bien en personne ; privilégier les rencontres en lieu public sûr ; vérifier les papiers pour les véhicules et l'immobilier ; signaler toute annonce suspecte.",
      "7. Boutique Pro & partenariats : choisir le profil « Pro » pour ouvrir une vitrine dédiée avec plus de visibilité, ou contacter l'équipe Airbubess via le pied de page (« Nous contacter » / « Ouvrir une Boutique Pro ») pour devenir partenaire ou sponsor.",
      "",
      "Données réelles actuellement disponibles (annonces approuvées uniquement) :",
      adsContext
    ].join('\n');
  },
  aiOpenAd(adId){
    const safeId = String(adId || '').trim();
    if(!safeId) return;
    const found = (this.state.ads || []).find(a => a && a.id === safeId && this.isPublicAd(a));
    if(!found){
      this.toast("Cette annonce n'est plus disponible.");
      return;
    }
    this.aiToggle(false);
    this.go('detail', safeId);
  },
  aiDetectLang(text){
    const n = this.aiNormalizeText(text);
    if(/\b(nanga def|nangadef|salaam|mangi fi|jaajef|jerejef|waaw|begg|kay|dama|lane|lan|naka|yalla|senegalais|xam)\b/.test(n)) return 'wo';
    if(/\b(hello|hi|hey|how do i|how to|search|looking for|account|post an ad|scam|safety|seller|contact|partner|thank|thanks|help)\b/.test(n)) return 'en';
    return 'fr';
  },
  aiBuildFallbackReply(query){
    const q = this.aiNormalizeText(query);
    const lang = this.aiDetectLang(query);
    const isSearchIntent = /\b(cherche|recherche|trouve|trouver|achat|acheter|louer|location|vente|vendre|prix|iphone|samsung|macbook|pc|ordinateur|toyota|hyundai|voiture|moto|yamaha|appartement|villa|studio|terrain|maison|emploi|job|cours|service|canape|frigo|boubou|riz|search|looking|find|buy|rent|begg)\b/.test(q);

    // 1. Recherche directe dans les annonces approuvées (fonctionne même sans clé Gemini)
    if(isSearchIntent){
      const res = this.findRelevantApprovedAds(query, 5);
      if(res.matched && res.items.length){
        const list = res.items.map(ad => {
          const loc = [ad.ville, ad.region].filter(Boolean).join(', ') || 'Sénégal';
          return `• **${ad.title}** (${this.aiFormatAdPrice(ad)} · ${loc}) [[ad:${ad.id}]]`;
        }).join('\n');
        if(lang === 'en') return `Here are approved listings currently available on Airbubess:\n${list}\n\nSafety tip: never pay in advance before seeing the item in person.`;
        if(lang === 'wo') return `Nii lañu am ci Airbubess léegi:\n${list}\n\nXel-xelal bu am solo: bul fey ci kanam bu giseegul mbir mi.`;
        return `Voici des annonces approuvées disponibles sur **Airbubess** :\n${list}\n\n💡 Utilisez aussi la barre de recherche en haut pour filtrer par région.`;
      }
      if(res.total > 0 && /\b(trouve|trouver|cherche|recherche|search|looking|find)\b/.test(q)){
        const sample = res.items.slice(0, 4).map(ad => `• **${ad.title}** (${this.aiFormatAdPrice(ad)}) [[ad:${ad.id}]]`).join('\n');
        return `Je n'ai pas trouvé d'annonce exacte pour cette recherche, mais voici quelques annonces récentes en ligne :\n${sample}\n\nEssayez un mot-clé plus simple (ex : *iPhone*, *Toyota*, *Appartement*, *Terrain*) ou la barre de recherche en haut.`;
      }
    }

    // 2. Déposer une annonce / modération
    if(/\b(depos|publi|poster|vendre|mettre en ligne|annonce|post an ad|sell|moderat|attente|delai|valide|approuv)\b/.test(q)){
      if(lang === 'en') return "To post an ad on **Airbubess**:\n1. Click **Se connecter** (or create an account).\n2. Click **+ Déposer une annonce**.\n3. Pick the category, title, price (or Gratuit), location (region/city/area), description and photos.\n4. Click **Publier l'annonce**.\n\nEach ad stays briefly in **En attente** while our team reviews it before going live.";
      if(/\b(moderat|attente|delai|valide|approuv)\b/.test(q)){
        return "Après soumission, chaque annonce passe en statut **En attente** le temps d'une vérification rapide par l'équipe Airbubess.\nCe délai de modération permet de garantir des annonces fiables et de protéger les acheteurs contre les arnaques. Dès validation, elle apparaît immédiatement sur le site !";
      }
      return "Pour **déposer une annonce** sur Airbubess :\n1. Connectez-vous ou créez un compte.\n2. Cliquez sur **+ Déposer une annonce**.\n3. Choisissez la catégorie, puis renseignez le titre, le prix (ou **Gratuit**), la localisation (région, ville, quartier), la description et vos photos.\n4. Validez avec **Publier l'annonce**.\n\n⏳ Votre annonce passe brièvement en **En attente** de modération avant d'être publiée en ligne.";
    }

    // 3. Créer un compte / connexion
    if(/\b(compte|inscri|creer|connecter|connexion|mot de passe|account|sign up|login)\b/.test(q)){
      return "Pour **créer un compte** sur Airbubess :\n1. Cliquez sur **Se connecter** en haut à droite.\n2. Sélectionnez **Créer un compte**.\n3. Indiquez votre nom, téléphone, email et mot de passe, puis choisissez **Particulier** ou **Pro**.\n\nVous pourrez ensuite publier vos annonces, sauvegarder vos favoris et écrire aux vendeurs.";
    }

    // 4. Contacter un vendeur
    if(/\b(contact|vendeur|message|ecrire|appeler|telephone|whatsapp|seller)\b/.test(q)){
      return "Pour **contacter un vendeur** :\n1. Ouvrez l'annonce qui vous intéresse.\n2. Utilisez les boutons de contact affichés (messagerie Airbubess, téléphone ou WhatsApp selon les options du vendeur).\n3. Pensez à poser vos questions sur l'état du bien et à convenir d'une rencontre en lieu public.";
    }

    // 5. Sécurité / arnaques
    if(/\b(secur|arnaqu|escroq|fiabl|paiement|avance|scam|safety|trust|wave|orange money)\b/.test(q)){
      if(lang === 'en') return "🛡️ **Airbubess Safety Tips**:\n• Never send money in advance (no deposit via mobile money) before seeing and checking the item.\n• Meet in a safe, public place.\n• Verify official papers for cars and real estate.\n• Report any suspicious listing immediately.";
      return "🛡️ **Conseils de sécurité Airbubess** :\n• **Ne payez jamais d'avance** (Wave, Orange Money, virement ou acompte) avant d'avoir vu et vérifié le bien.\n• Rencontrez le vendeur dans un **lieu public sûr**, idéalement en journée.\n• Vérifiez l'état du produit et les **papiers officiels** pour les véhicules et l'immobilier.\n• Signalez toute offre trop belle pour être vraie.";
    }

    // 6. Boutique Pro & Partenaires
    if(/\b(boutique|pro|professionnel|partenair|sponsor|banniere|publicit|partner|vitrine)\b/.test(q)){
      return "🏪 **Ouvrir une Boutique Pro ou devenir partenaire** :\n• Créez un compte en choisissant le type **Pro** pour disposer d'une vitrine dédiée et d'une meilleure visibilité sur vos annonces.\n• Pour un partenariat ou un encart sponsorisé, consultez **Ouvrir une Boutique Pro** ou **Nous contacter** en bas de la page.";
    }

    // 7. Salutations & aide générale
    if(lang === 'wo'){
      return "Salaam aleekum, nanga def ! 👋 Mangi fi ngir dimbali la ci **Airbubess**.\nMën nga ma laaj : **wut annonce**, **dugal annonce**, **ubbi compte**, **jokkoo ak jaaykat**, **xel-xelal yu sécurité** walla **Boutique Pro**.";
    }
    if(lang === 'en'){
      return "Hello 👋 I'm the official **Airbubess** assistant! Ask me how to **find listings**, **create an account**, **post an ad**, **contact a seller**, **stay safe from scams**, or **open a Pro Shop**.";
    }
    return "Bonjour 👋 Je suis l'assistant officiel d'**Airbubess** ! Je peux vous aider à :\n• **Rechercher une annonce** (tapez par ex. *Je cherche un iPhone* ou *Appartement Almadies*)\n• **Créer un compte** ou **déposer une annonce** étape par étape\n• **Contacter un vendeur** et connaître le délai de modération\n• **Éviter les arnaques** (ne payez jamais d'avance avant de voir le bien)\n• **Ouvrir une Boutique Pro** ou devenir partenaire";
  },
  initAssistant(){
    if(document.getElementById('aiFab')) return;
    const fab = document.createElement('button');
    fab.id = 'aiFab'; fab.className = 'ai-fab'; fab.type = 'button';
    fab.setAttribute('aria-label', "Ouvrir l'assistant IA Airbubess");
    fab.title = "Besoin d'aide ? L'assistant Airbubess vous guide";
    fab.innerHTML = '<img class="ai-fab-logo" src="'+this.siteLogoSrc()+'" alt="Logo Airbubess"><span class="ai-fab-close">✕</span><span class="ai-fab-dot"></span>';
    fab.onclick = ()=>App.aiToggle();
    const panel = document.createElement('div');
    panel.id = 'aiPanel'; panel.className = 'ai-panel'; panel.hidden = true;
    panel.innerHTML = `\
      <div class="ai-head">\
        <img class="ai-logo" src="${this.siteLogoSrc()}" alt="Logo Airbubess">\
        <div class="ai-head-txt">\
          <b class="ai-brand">Airbubess</b>\
          <span>Assistant IA · en ligne</span>\
        </div>\
        <button class="ai-head-btn" onclick="App.aiReset()" title="Recommencer la conversation">↻</button>\
        <button class="ai-head-btn" onclick="App.aiToggle()" title="Fermer">✕</button>\
      </div>\
      <div class="ai-msgs" id="aiMsgs"></div>\
      <div class="ai-chips">\
        <button class="ai-chip" onclick="App.aiQuick('Comment déposer une annonce ?')">❓ Déposer une annonce</button>\
        <button class="ai-chip" onclick="App.aiQuick('Quels sont tes conseils de sécurité ?')">🛡️ Sécurité</button>\
        <button class="ai-chip" onclick="App.aiQuick('Comment ouvrir une Boutique Pro ?')">🏪 Boutique Pro</button>\
        <button class="ai-chip" onclick="App.aiQuick('Comment contacter un vendeur ?')">💬 Contacter un vendeur</button>\
      </div>\
      <div class="ai-input-row">\
        <input type="text" id="aiInput" maxlength="500" placeholder="Écrivez votre question…" onkeydown="if(event.key==='Enter')App.aiSend()">\
        <button class="ai-send" id="aiSendBtn" onclick="App.aiSend()" aria-label="Envoyer">➤</button>\
      </div>`;
    // Bulle d'accroche « clin d'œil » affichée à chaque visiteur
    const teaser = document.createElement('button');
    teaser.id = 'aiTeaser'; teaser.className = 'ai-teaser'; teaser.type = 'button';
    teaser.hidden = true;
    teaser.setAttribute('aria-label', "Ouvrir l'assistant IA Airbubess");
    teaser.innerHTML = '<b>Besoin d\u2019un coup de main ?</b><span>👋 L\u2019assistant Airbubess vous guide — cliquez ici !</span>';
    teaser.onclick = ()=>{ App.aiTeaser(false); App.aiToggle(true); };
    document.body.appendChild(fab);
    document.body.appendChild(panel);
    document.body.appendChild(teaser);
    // Clin d'œil de bienvenue à chaque visiteur (logo qui cligne + bulle d'accroche)
    setTimeout(()=>{
      App.aiWink();
      if(!App.state.aiGreeted){
        App.aiTeaser(true);
        setTimeout(()=>App.aiTeaser(false), 10000);
      }
    }, 2200);
    // Rappel discret toutes les 60 s tant que l'assistant n'a jamais été ouverte
    App.state.aiWinkTimer = setInterval(()=>{
      const p = document.getElementById('aiPanel');
      if(p && p.hidden) App.aiWink();
    }, 60000);
    // Fermeture par clic à l'extérieur du panneau
    document.addEventListener('click', e=>{
      const p = document.getElementById('aiPanel');
      if(!p || p.hidden) return;
      if(p.contains(e.target)) return;
      const f = document.getElementById('aiFab');
      if(f && f.contains(e.target)) return;
      const tz = document.getElementById('aiTeaser');
      if(tz && tz.contains(e.target)) return;
      App.aiToggle(false);
    });
    // Fermeture par la touche Échap
    document.addEventListener('keydown', e=>{
      if(e.key!=='Escape') return;
      const p = document.getElementById('aiPanel');
      if(p && !p.hidden) App.aiToggle(false);
    });
  },
  /* Clin d'œil : le logo de la bulle cligne de l'œil et se balance */
  aiWink(){
    const fab = document.getElementById('aiFab');
    const panel = document.getElementById('aiPanel');
    if(!fab || !panel || !panel.hidden) return;
    if(this.state.aiGreeted) return;
    fab.classList.remove('wink');
    void fab.offsetWidth;
    fab.classList.add('wink');
    setTimeout(()=>fab.classList.remove('wink'), 1900);
  },
  aiTeaser(show){
    const t = document.getElementById('aiTeaser');
    if(t) t.hidden = !show;
  },
  aiToggle(open){
    const panel = document.getElementById('aiPanel');
    if(!panel) return;
    this.aiTeaser(false);
    if(!this.state.aiGreeted && this.state.aiWinkTimer){ clearInterval(this.state.aiWinkTimer); this.state.aiWinkTimer = null; }
    const show = (open===undefined) ? panel.hidden : !!open;
    if(show){
      this.state.aiGreeted = true;
      if(!this.state.aiHistory.length) this.state.aiHistory.push({role:'assistant', content:this.AI_WELCOME()});
      panel.hidden = false;
      document.body.classList.add('ai-open');
      this.aiRender();
      if(this.isDirectSupabaseReady()) this.refreshPublicAds(false);
      const inp = document.getElementById('aiInput');
      if(inp) setTimeout(()=>inp.focus(), 120);
    } else {
      panel.hidden = true;
      document.body.classList.remove('ai-open');
    }
  },
  aiRender(){
    const wrap = document.getElementById('aiMsgs');
    if(!wrap) return;
    const validIds = new Set((this.state.ads || []).filter(a => this.isPublicAd(a)).map(a => String(a.id)));
    const fmt = t => {
      const buttons = [];
      let safe = this.escapeHtml(t);
      safe = safe.replace(/\[\[ad:([a-zA-Z0-9_-]{1,80})\]\]/g, (_m, id) => {
        if(!validIds.has(id)) return '';
        const idx = buttons.length;
        buttons.push(`<button type="button" class="ai-ad-link" onclick="App.aiOpenAd('${id}')">Voir l'annonce →</button>`);
        return `\u0000AD${idx}\u0000`;
      });
      safe = safe.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
      safe = safe.replace(/(^|\n)[•*]\s+/g, '$1• ');
      safe = safe.replace(/[*`_]/g, '');
      safe = safe.replace(/\n/g, '<br>');
      safe = safe.replace(/\u0000AD(\d+)\u0000/g, (_m, idx) => buttons[Number(idx)] || '');
      return safe;
    };
    wrap.innerHTML = this.state.aiHistory.map(m =>
      `<div class="ai-msg ${m.role==='user'?'user':'bot'}">${fmt(m.content)}</div>`
    ).join('') + (this.state.aiBusy ? '<div class="ai-msg bot ai-typing"><span></span><span></span><span></span></div>' : '');
    wrap.scrollTop = wrap.scrollHeight;
  },
  async aiSend(preset){
    const inp = document.getElementById('aiInput');
    const text = (typeof preset==='string' ? preset : (inp ? inp.value : '')).trim();
    if(!text || this.state.aiBusy) return;
    if(inp && typeof preset!=='string') inp.value = '';
    this.state.aiHistory.push({role:'user', content:text});
    this.state.aiBusy = true;
    this.aiRender();
    const btn = document.getElementById('aiSendBtn'); if(btn) btn.disabled = true;

    let reply = '';
    let geminiErrorMsg = '';
    try{
      // Rafraîchit les annonces approuvées en direct depuis Supabase si disponible (cache 10 s)
      if(this.isDirectSupabaseReady()){
        try{ await this.refreshPublicAds(false); }catch(_){}
      }

      const apiKey = this.getGeminiApiKey();
      if(apiKey){
        const adsContext = this.buildAssistantAdsContext(text);
        const systemPrompt = this.AI_SYSTEM_PROMPT(adsContext);
        const rawTurns = this.state.aiHistory.slice(-10).map(m => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: String(m.content || '').slice(0, 1200) }]
        }));
        const firstUserIdx = rawTurns.findIndex(t => t.role === 'user');
        const contents = firstUserIdx >= 0 ? rawTurns.slice(firstUserIdx) : [{ role:'user', parts:[{ text }] }];

        const controller = (typeof AbortController !== 'undefined') ? new AbortController() : null;
        const timeoutId = controller ? setTimeout(()=>controller.abort(), 15000) : null;
        try{
          const resp = await fetch(
            this.GEMINI_MODEL_ENDPOINT,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': apiKey.trim()
              },
              signal: controller ? controller.signal : undefined,
              body: JSON.stringify({
                system_instruction: { parts: [{ text: systemPrompt }] },
                contents,
                generationConfig: {
                  temperature: 0.5,
                  maxOutputTokens: 700
                }
              })
            }
          );
          if(resp.ok){
            const data = await resp.json().catch(()=>({}));
            const parts = data?.candidates?.[0]?.content?.parts || [];
            reply = parts.map(p => (typeof p?.text === 'string' ? p.text : '')).filter(Boolean).join('\n').trim();
          } else {
            geminiErrorMsg = await this.formatGeminiApiError(resp);
          }
        } finally {
          if(timeoutId) clearTimeout(timeoutId);
        }
      }
    }catch(err){
      geminiErrorMsg = (err && err.name === 'AbortError')
        ? 'délai d’attente dépassé (timeout)'
        : ((err && err.message) ? err.message : 'erreur réseau');
    }

    if(!reply){
      reply = this.aiBuildFallbackReply(text);
      if(geminiErrorMsg){
        reply = `⚠️ Erreur API Gemini (${geminiErrorMsg})\n\n${reply}`;
      }
    }

    this.state.aiHistory.push({role:'assistant', content:reply});
    this.state.aiBusy = false;
    const b2 = document.getElementById('aiSendBtn'); if(b2) b2.disabled = false;
    this.aiRender();
  },
  aiQuick(q){ this.aiSend(q); },
  aiReset(){
    this.state.aiHistory = [{role:'assistant', content:this.AI_WELCOME()}];
    this.aiRender();
  },

  /* ---------- MENU MOBILE ---------- */
  openMobileMenu(){
    this.openModal(`
      <button class="modal-close" onclick="App.closeModal()">✕</button>
      <h3>Menu</h3>
      <div style="display:flex;flex-direction:column;gap:4px;margin-top:10px;">
        <button class="btn-secondary" onclick="App.closeModal(); App.go('home')">🏠 Accueil</button>
        <button class="btn-secondary" onclick="App.closeModal(); App.go('listings')">🔎 Toutes les annonces</button>
        <button class="btn-secondary" onclick="App.closeModal(); App.go('post')">+ Déposer une annonce</button>
        <button class="btn-secondary" onclick="App.closeModal(); App.go('favoris')">♥ Favoris</button>
        <button class="btn-secondary" onclick="App.closeModal(); App.openNotifPanel()">🔔 Notifications</button>
        <button class="btn-secondary" onclick="App.closeModal(); App.go('chat')">💬 Messages</button>
        <button class="btn-secondary" onclick="App.closeModal(); App.onAccountClick()">👤 Mon compte</button>
        <button class="btn-secondary" onclick="App.closeModal(); App.openVitrineSpace()">🏬 Espace Annonceur</button>
      </div>
    `);
  },

  /* ---------- PWA : SERVICE WORKER & BANNIÈRE D'INSTALLATION MOBILE ---------- */
  PWA_DISMISS_KEY: 'airbubess_pwa_dismiss_until',
  PWA_DISMISS_MS: 7 * 24 * 60 * 60 * 1000,
  _pwaDeferredPrompt: null,
  _pwaTimer: null,

  isPWAInstalled(){
    try{
      if(window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) return true;
      if(window.navigator && window.navigator.standalone === true) return true;
      if(document.referrer && document.referrer.startsWith('android-app://')) return true;
    }catch(_){}
    return false;
  },

  isMobileDevice(){
    try{
      const ua = navigator.userAgent || '';
      if(/android|iphone|ipad|ipod|blackberry|iemobile|opera mini|mobile/i.test(ua)) return true;
      if(window.matchMedia && window.matchMedia('(max-width: 768px)').matches) return true;
    }catch(_){}
    return false;
  },

  isIOSDevice(){
    try{
      const ua = navigator.userAgent || '';
      const isClassic = /iphone|ipad|ipod/i.test(ua);
      const isIPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
      return isClassic || isIPadOS;
    }catch(_){
      return false;
    }
  },

  isPWADismissed(){
    try{
      const until = Number(localStorage.getItem(this.PWA_DISMISS_KEY) || 0);
      return Number.isFinite(until) && until > Date.now();
    }catch(_){
      return false;
    }
  },

  shouldShowPWABanner(){
    if(this.isPWAInstalled()) return false;
    if(this.isPWADismissed()) return false;
    if(!this.isMobileDevice()) return false;
    if(/^#admin/i.test(window.location.hash || '')) return false;
    return true;
  },

  initPWAInstall(){
    // 1. Enregistrement du Service Worker (léger, non bloquant pour Supabase)
    if('serviceWorker' in navigator){
      const isLocalhost = ['localhost', '127.0.0.1'].includes(window.location.hostname);
      if(window.location.protocol === 'https:' || isLocalhost){
        window.addEventListener('load', ()=>{
          navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(()=>{});
        });
      }
    }

    // 2. Capture de l'événement natif Android / Chrome / Edge
    window.addEventListener('beforeinstallprompt', (e)=>{
      e.preventDefault();
      this._pwaDeferredPrompt = e;
      if(this.shouldShowPWABanner()){
        this.showPWABanner();
      }
    });

    // 3. Masquer immédiatement dès que l'application est installée
    window.addEventListener('appinstalled', ()=>{
      this._pwaDeferredPrompt = null;
      this.hidePWABanner();
      this.toast('✓ Airbubess a été installée sur votre écran d\'accueil !');
    });

    // 4. Masquer la bannière dans l'espace administrateur
    window.addEventListener('hashchange', ()=>{
      if(/^#admin/i.test(window.location.hash || '')) this.hidePWABanner();
    });

    // 5. Affichage discret sur mobile (iPhone/Safari ou navigateur mobile sans beforeinstallprompt)
    if(this.shouldShowPWABanner()){
      clearTimeout(this._pwaTimer);
      this._pwaTimer = setTimeout(()=>{
        if(this.shouldShowPWABanner()) this.showPWABanner();
      }, 1500);
    }
  },

  showPWABanner(){
    if(!this.shouldShowPWABanner()) return;
    let el = document.getElementById('pwaInstallBanner');
    if(!el){
      el = document.createElement('div');
      el.id = 'pwaInstallBanner';
      el.className = 'pwa-banner';
      el.setAttribute('role', 'region');
      el.setAttribute('aria-label', "Installer l'application Airbubess");
      el.innerHTML = `
        <img class="pwa-banner-icon" src="/pwa-192x192.png" alt="Airbubess" width="42" height="42">
        <div class="pwa-banner-text">
          <strong>Installer l'application Airbubess</strong>
          <span>Accès rapide depuis votre écran d'accueil</span>
        </div>
        <button type="button" class="pwa-banner-install" onclick="App.triggerPWAInstall()">Installer</button>
        <button type="button" class="pwa-banner-close" onclick="App.dismissPWABanner()" aria-label="Fermer" title="Fermer">✕</button>
      `;
      document.body.appendChild(el);
    }
    requestAnimationFrame(()=> el.classList.add('visible'));
  },

  hidePWABanner(){
    clearTimeout(this._pwaTimer);
    const el = document.getElementById('pwaInstallBanner');
    if(!el) return;
    el.classList.remove('visible');
    setTimeout(()=>{ if(el && el.parentNode) el.parentNode.removeChild(el); }, 300);
  },

  dismissPWABanner(){
    try{
      localStorage.setItem(this.PWA_DISMISS_KEY, String(Date.now() + this.PWA_DISMISS_MS));
    }catch(_){}
    this.hidePWABanner();
  },

  async triggerPWAInstall(){
    if(this._pwaDeferredPrompt){
      const promptEvent = this._pwaDeferredPrompt;
      this._pwaDeferredPrompt = null;
      try{
        await promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        if(choice && choice.outcome === 'accepted'){
          this.hidePWABanner();
        }
      }catch(_){
        this.showInstallGuideModal();
      }
      return;
    }
    this.showInstallGuideModal();
  },

  showInstallGuideModal(){
    const isIOS = this.isIOSDevice();
    const stepsHtml = isIOS ? `
      <div class="pwa-ios-steps">
        <div class="pwa-ios-step">
          <div class="pwa-ios-badge share" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
              <polyline points="16 6 12 2 8 6"></polyline>
              <line x1="12" y1="2" x2="12" y2="15"></line>
            </svg>
          </div>
          <div>1. Appuyez sur le bouton <strong>Partager</strong> en bas de Safari.</div>
        </div>
        <div class="pwa-ios-step">
          <div class="pwa-ios-badge">＋</div>
          <div>2. Faites défiler et appuyez sur <strong>« Sur l'écran d'accueil »</strong>.</div>
        </div>
        <div class="pwa-ios-step">
          <div class="pwa-ios-badge">✓</div>
          <div>3. Appuyez sur <strong>« Ajouter »</strong> en haut à droite.</div>
        </div>
      </div>
    ` : `
      <div class="pwa-ios-steps">
        <div class="pwa-ios-step">
          <div class="pwa-ios-badge">⋮</div>
          <div>1. Ouvrez le menu de votre navigateur en haut à droite.</div>
        </div>
        <div class="pwa-ios-step">
          <div class="pwa-ios-badge">＋</div>
          <div>2. Appuyez sur <strong>« Installer l'application »</strong> ou <strong>« Ajouter à l'écran d'accueil »</strong>.</div>
        </div>
      </div>
    `;
    this.openModal(`
      <button class="modal-close" onclick="App.closeModal()">✕</button>
      <div class="pwa-ios-head">
        <img src="/pwa-192x192.png" alt="Airbubess">
        <div>
          <h3>Installer Airbubess</h3>
          <p>${isIOS ? 'Sur iPhone / iPad (Safari)' : 'Sur votre téléphone'}</p>
        </div>
      </div>
      ${stepsHtml}
      <button class="btn-primary" style="width:100%;" onclick="App.closeModal()">J'ai compris</button>
    `);
  }
};

App.init();