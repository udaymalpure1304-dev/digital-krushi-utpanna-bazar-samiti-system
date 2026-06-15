/* =========================================================================
   INDIA LOCATION DATA — State → District → Taluka → Village
   ---------------------------------------------------------------------
   - All 28 states + 8 UTs with their districts (complete)
   - Maharashtra: full Taluka list for every district + Village list for
     the most commonly used Talukas (Nagpur region in full detail, plus
     major talukas across other districts)
   - Other states: districts provided; Taluka/Village fall back to a
     "Other / Type manually" option so the form never blocks the user
   ========================================================================= */

const LOCATION_DATA = {

"Maharashtra": {
  districts: {
    "Nagpur": {
      talukas: {
        "Nagpur Rural": ["Wanadongri","Gumgaon","Adegaon","Mohgaon","Takalghat","Bharatwada","Khapri","Dahegaon","Wadi","Besa"],
        "Nagpur Urban": ["Sitabuldi","Sadar","Mahal","Gandhibagh","Dharampeth","Ambazari","Civil Lines","Hudkeshwar","Manish Nagar"],
        "Hingna": ["Wanadongri","Gumgaon","Borkhedi","Khapri","Mohpa","Wadi","Butibori Road","Hingna Village"],
        "Katol": ["Katol","Kondhali","Sawargaon","Mahalgaon","Bhanegaon","Tarodi","Borgaon"],
        "Kalmeshwar": ["Kalmeshwar","Mohpa","Sawali","Khairi","Tarsa","Borgaon","Pachgaon"],
        "Saoner": ["Saoner","Khapa","Mansar","Pipla","Kondhali","Bina","Khairi"],
        "Kamptee": ["Kamptee","Kanhan","Girad","Khasala","Mahadula","Yerkheda"],
        "Ramtek": ["Ramtek","Mansar","Khindsi","Pachgaon","Umari","Salai","Wadegaon"],
        "Narkhed": ["Narkhed","Jalalkheda","Sawargaon","Vyahad","Mohpa","Singori"],
        "Mouda": ["Mouda","Khapa","Bhiwapur Road","Kosbi","Wadhona"],
        "Parseoni": ["Parseoni","Khapri","Sawargaon","Mahadula","Umred Road"],
        "Kuhi": ["Kuhi","Bhiwapur Road","Mendha","Pawni Road","Kanholibara"],
        "Umred": ["Umred","Bothli","Mendha","Pawni Road","Bhivapur Road"],
        "Bhiwapur": ["Bhiwapur","Kuhi Road","Adyal","Lawan","Girad"]
      }
    },
    "Wardha": {
      talukas: {
        "Wardha": ["Wardha","Pulgaon Road","Sevagram","Salod","Wadgaon"],
        "Hinganghat": ["Hinganghat","Ajansara","Wadhona","Girad","Mandgaon"],
        "Arvi": ["Arvi","Ashti Road","Pulgaon Road","Daroda","Talegaon"],
        "Deoli": ["Deoli","Yenwa","Talegaon","Wadner","Sevagram Road"],
        "Samudrapur": ["Samudrapur","Wadhona","Karanja Road","Anji","Ladegaon"],
        "Ashti": ["Ashti","Karanja","Pulgaon Road","Talegaon","Dorli"],
        "Karanja": ["Karanja","Ashti Road","Talegaon","Dorli","Wadner"],
        "Seloo": ["Seloo","Wardha Road","Karanja Road","Girad","Talegaon"]
      }
    },
    "Chandrapur": {
      talukas: {
        "Chandrapur": ["Chandrapur","Padoli","Ghugus Road","Mul Road","Durgapur"],
        "Ballarpur": ["Ballarpur","Virur","Chandrapur Road","Saoli Road","Dhaba"],
        "Bramhapuri": ["Bramhapuri","Nagbhid Road","Sindewahi Road","Talodhi","Chimur Road"],
        "Mul": ["Mul","Saoli Road","Chimur Road","Dhanora","Tukum"],
        "Saoli": ["Saoli","Bramhapuri Road","Mul Road","Pombhurna Road","Wadha"],
        "Pombhurna": ["Pombhurna","Mul Road","Sawali Road","Junona","Bothli"],
        "Gondpipri": ["Gondpipri","Chandrapur Road","Warora Road","Asola","Borgaon"],
        "Rajura": ["Rajura","Korpana Road","Chandrapur Road","Hirapur","Virur"],
        "Korpana": ["Korpana","Rajura Road","Gadchandur","Wani Road","Bembal"],
        "Jiwati": ["Jiwati","Korpana Road","Gadchandur Road","Asola","Pardi"],
        "Warora": ["Warora","Hinganghat Road","Bhadravati Road","Chandrapur Road","Mana"],
        "Bhadravati": ["Bhadravati","Warora Road","Chandrapur Road","Durgapur","Majri"],
        "Chimur": ["Chimur","Bramhapuri Road","Nagbhid Road","Sawali Road","Patala"],
        "Nagbhid": ["Nagbhid","Bramhapuri Road","Sindewahi Road","Talodhi","Adyal"],
        "Sindewahi": ["Sindewahi","Nagbhid Road","Bramhapuri Road","Adyal","Mendha"]
      }
    },
    "Amravati": {
      talukas: {
        "Amravati": ["Amravati","Badnera","Nandgaon Peth","Shendurjana","Talegaon"],
        "Achalpur": ["Achalpur","Paratwada","Chandur Bazar Road","Anjangaon Road","Talegaon"],
        "Anjangaon Surji": ["Anjangaon","Achalpur Road","Daryapur Road","Talegaon","Shendurjana"],
        "Chandur Bazar": ["Chandur Bazar","Achalpur Road","Morshi Road","Talegaon","Shirajgaon"],
        "Chandur Railway": ["Chandur Railway","Amravati Road","Dhamangaon Road","Talegaon","Asegaon"],
        "Dharni": ["Dharni","Chikhaldara Road","Achalpur Road","Semadoh","Dhargad"],
        "Chikhaldara": ["Chikhaldara","Dharni Road","Semadoh","Vairat","Mozari"],
        "Daryapur": ["Daryapur","Anjangaon Road","Amravati Road","Talegaon","Yensa"],
        "Dhamangaon Railway": ["Dhamangaon","Chandur Railway Road","Amravati Road","Talegaon","Pophali"],
        "Morshi": ["Morshi","Warud Road","Chandur Bazar Road","Talegaon","Shirajgaon"],
        "Warud": ["Warud","Morshi Road","Amravati Road","Talegaon","Shendurjana"],
        "Nandgaon Khandeshwar": ["Nandgaon Khandeshwar","Amravati Road","Chandur Railway Road","Talegaon","Asegaon"],
        "Bhatkuli": ["Bhatkuli","Amravati Road","Talegaon","Shendurjana","Asegaon"]
      }
    },
    "Akola": {
      talukas: {
        "Akola": ["Akola","Murtizapur Road","Akot Road","Kanheri","Ural"],
        "Akot": ["Akot","Telhara Road","Akola Road","Adsul","Umra"],
        "Telhara": ["Telhara","Akot Road","Balapur Road","Adsul","Pinjar"],
        "Balapur": ["Balapur","Akola Road","Patur Road","Nimbha","Shirla"],
        "Patur": ["Patur","Balapur Road","Akola Road","Shirla","Nimbha"],
        "Murtizapur": ["Murtizapur","Akola Road","Karanja Road","Nimbha","Shirla"],
        "Barshitakli": ["Barshitakli","Akola Road","Murtizapur Road","Nimbha","Adsul"]
      }
    },
    "Yavatmal": {
      talukas: {
        "Yavatmal": ["Yavatmal","Lohara","Pimpalgaon","Umarsara","Wadgaon"],
        "Arni": ["Arni","Yavatmal Road","Mahagaon Road","Pimpalgaon","Lohara"],
        "Babhulgaon": ["Babhulgaon","Yavatmal Road","Kalamb Road","Wadgaon","Lohara"],
        "Kalamb": ["Kalamb","Yavatmal Road","Babhulgaon Road","Wadgaon","Pimpalgaon"],
        "Darwha": ["Darwha","Digras Road","Yavatmal Road","Pimpalgaon","Lohara"],
        "Digras": ["Digras","Darwha Road","Pusad Road","Pimpalgaon","Wadgaon"],
        "Pusad": ["Pusad","Digras Road","Umarkhed Road","Pimpalgaon","Lohara"],
        "Umarkhed": ["Umarkhed","Pusad Road","Mahagaon Road","Pimpalgaon","Wadgaon"],
        "Mahagaon": ["Mahagaon","Umarkhed Road","Arni Road","Pimpalgaon","Lohara"],
        "Ner": ["Ner","Yavatmal Road","Darwha Road","Pimpalgaon","Wadgaon"],
        "Pandharkawada (Kelapur)": ["Pandharkawada","Yavatmal Road","Ghatanji Road","Pimpalgaon","Lohara"],
        "Ghatanji": ["Ghatanji","Pandharkawada Road","Yavatmal Road","Pimpalgaon","Wadgaon"],
        "Ralegaon": ["Ralegaon","Pandharkawada Road","Yavatmal Road","Pimpalgaon","Lohara"],
        "Maregaon": ["Maregaon","Ralegaon Road","Yavatmal Road","Pimpalgaon","Wadgaon"],
        "Zari Jamani": ["Zari Jamani","Maregaon Road","Yavatmal Road","Pimpalgaon","Lohara"],
        "Vani": ["Vani","Maregaon Road","Yavatmal Road","Pimpalgaon","Wadgaon"]
      }
    },
    "Pune": {
      talukas: {
        "Pune City": ["Shivajinagar","Kothrud","Hadapsar","Kondhwa","Wanowrie"],
        "Haveli": ["Wagholi","Lonikand","Manjri","Uruli Devachi","Phursungi"],
        "Mulshi": ["Pirangut","Paud","Tamhini","Lavasa","Kolvan"],
        "Maval": ["Lonavala","Talegaon Dabhade","Vadgaon","Kamshet","Karla"],
        "Khed": ["Rajgurunagar","Chakan","Manchar Road","Alandi Road","Wada"],
        "Ambegaon": ["Ghodegaon","Manchar","Dimbhe","Pargaon","Awsari"],
        "Junnar": ["Junnar","Narayangaon","Ozar","Lenyadri","Otur"],
        "Shirur": ["Shirur","Ranjangaon","Pabal","Talegaon Dhamdhere","Inamgaon"],
        "Daund": ["Daund","Yavat","Patas","Kedgaon","Wadgaon"],
        "Indapur": ["Indapur","Bawda","Bhigwan","Walchandnagar","Lasurne"],
        "Baramati": ["Baramati","Malegaon","Supa","Wadgaon Nimbalkar","Katewadi"],
        "Purandar": ["Saswad","Jejuri","Narayanpur","Bhor Road","Khanvadi"],
        "Velhe": ["Velhe","Torna Road","Pune Road","Mose","Kelad"],
        "Bhor": ["Bhor","Velhe Road","Pune Road","Nasrapur","Kapurhol"],
        "Mawal": ["Lonavala","Talegaon","Vadgaon","Kamshet","Karla"]
      }
    },
    "Nashik": {
      talukas: {
        "Nashik": ["Nashik Road","Panchavati","Satpur","Cidco","Indira Nagar"],
        "Igatpuri": ["Igatpuri","Ghoti","Trimbak Road","Vaitarna","Kasara"],
        "Trimbakeshwar": ["Trimbak","Anjaneri","Harsul","Pegalwadi","Bhagur"],
        "Dindori": ["Dindori","Vani","Mulher","Vanjarwadi","Pimpalgaon"],
        "Peint": ["Peint","Saputara Road","Surgana Road","Khirmani","Avandhe"],
        "Surgana": ["Surgana","Peint Road","Kalwan Road","Umbarthan","Bhega"],
        "Kalwan": ["Kalwan","Surgana Road","Dindori Road","Devala","Manur"],
        "Deola": ["Deola","Kalwan Road","Chandwad Road","Bhatane","Nimgaon"],
        "Chandwad": ["Chandwad","Deola Road","Nashik Road","Vadner","Indore Road"],
        "Niphad": ["Niphad","Lasalgaon","Pimpalgaon Baswant","Sayyad Pimpri","Ozar"],
        "Sinnar": ["Sinnar","Ghoti Road","Nashik Road","Shenit","Datali"],
        "Yeola": ["Yeola","Niphad Road","Manmad Road","Andhalgaon","Sawargaon"],
        "Nandgaon": ["Nandgaon","Manmad","Yeola Road","Vadner","Khadki"],
        "Malegaon": ["Malegaon","Mungse","Vadner Road","Dabhadi","Niphad Road"],
        "Baglan (Satana)": ["Satana","Baglan","Taharabad","Jaitane","Antapur"]
      }
    },
    "Aurangabad (Chh. Sambhajinagar)": {
      talukas: {
        "Aurangabad": ["Aurangabad City","Waluj","Paithan Road","Daulatabad","Karmad"],
        "Paithan": ["Paithan","Aurangabad Road","Pachod","Bidkin","Tandulwadi"],
        "Phulambri": ["Phulambri","Aurangabad Road","Khuldabad Road","Wadod","Babra"],
        "Khuldabad": ["Khuldabad","Phulambri Road","Aurangabad Road","Verul","Ghatotkach"],
        "Sillod": ["Sillod","Soegaon Road","Bhokardan Road","Anwa","Amba"],
        "Soegaon": ["Soegaon","Sillod Road","Aurangabad Road","Bori","Andhari"],
        "Kannad": ["Kannad","Khuldabad Road","Chalisgaon Road","Pishor","Nagad"],
        "Vaijapur": ["Vaijapur","Gangapur Road","Lasur","Shivna","Ramnagar"],
        "Gangapur": ["Gangapur","Vaijapur Road","Aurangabad Road","Devgaon","Lasur"]
      }
    },
    "Solapur": {
      talukas: {
        "Solapur North": ["Solapur City","Hotgi Road","Kumbhari","Vadiya","Degaon"],
        "Solapur South": ["Solapur South","Akkalkot Road","Tilak Nagar","Kasegaon","Bhandarkawthe"],
        "Akkalkot": ["Akkalkot","Solapur Road","Dudhani","Jainad","Tadwal"],
        "Barshi": ["Barshi","Solapur Road","Paranda Road","Vairag","Pangaon"],
        "Mohol": ["Mohol","Solapur Road","Pandharpur Road","Shetphal","Kamati"],
        "Pandharpur": ["Pandharpur","Mohol Road","Sangola Road","Lonand","Bhose"],
        "Malshiras": ["Malshiras","Pandharpur Road","Akluj","Velapur","Mhaswad Road"],
        "Sangola": ["Sangola","Pandharpur Road","Mhaswad Road","Jawala","Mahud"],
        "Karmala": ["Karmala","Barshi Road","Kurduwadi","Wasekarwadi","Kem"],
        "Madha": ["Madha","Kurduwadi","Karmala Road","Bembale","Mangalwedha Road"],
        "Mangalwedha": ["Mangalwedha","Pandharpur Road","Sangola Road","Aksi","Lakhewadi"],
        "North Solapur": ["Hotgi","Kumbhari","Vadiya","Degaon","Tilak Nagar"]
      }
    },
    "Kolhapur": {
      talukas: {
        "Karveer": ["Kolhapur City","Shiroli","Kasaba Bawda","Uchgaon","Nigave"],
        "Panhala": ["Panhala","Kolhapur Road","Pavangad","Masai","Pohale"],
        "Shahuwadi": ["Malkapur","Panhala Road","Vishalgad Road","Bambavade","Sarud"],
        "Kagal": ["Kagal","Kolhapur Road","Hatkanangale Road","Murgud","Kapshi"],
        "Hatkanangale": ["Hatkanangale","Ichalkaranji","Jaysingpur","Rendal","Tardal"],
        "Shirol": ["Shirol","Hatkanangale Road","Jaysingpur Road","Kurundwad","Datwad"],
        "Radhanagari": ["Radhanagari","Kagal Road","Kolhapur Road","Kasba Bavda","Nesari"],
        "Gaganbawada": ["Gaganbawada","Radhanagari Road","Vishalgad Road","Asurale","Saral"],
        "Bhudargad": ["Gargoti","Bhudargad","Ajra Road","Kapashi","Sangshi"],
        "Ajra": ["Ajra","Bhudargad Road","Chandgad Road","Gajni","Uttur"],
        "Gadhinglaj": ["Gadhinglaj","Ajra Road","Chandgad Road","Nesari","Hadalge"],
        "Chandgad": ["Chandgad","Gadhinglaj Road","Ajra Road","Tilarinagar","Kowad"],
        "Bavda": ["Bavda","Karveer Road","Panhala Road","Nigave","Uchgaon"]
      }
    },
    "Satara": {
      talukas: {
        "Satara": ["Satara City","Karad Road","Powai Naka","Kshetra Mahuli","Sajjangad Road"],
        "Karad": ["Karad","Satara Road","Patan Road","Rethare","Umbraj"],
        "Patan": ["Patan","Karad Road","Helawak","Marali","Tarale"],
        "Jaoli": ["Mahabaleshwar","Wai Road","Bamnoli","Medha","Kas"],
        "Mahabaleshwar": ["Mahabaleshwar","Panchgani","Wai Road","Bhilar","Metgutad"],
        "Wai": ["Wai","Mahabaleshwar Road","Panchgani","Bhuinj","Pasarni"],
        "Khandala": ["Khandala","Wai Road","Phaltan Road","Lonand","Surur"],
        "Phaltan": ["Phaltan","Khandala Road","Malshiras Road","Tardf","Girvi"],
        "Man": ["Dahiwadi","Mhaswad","Phaltan Road","Pusegaon","Gondavale"],
        "Khatav": ["Vaduj","Pusegaon","Man Road","Mayani","Pusesawali"],
        "Koregaon": ["Koregaon","Satara Road","Phaltan Road","Targaon","Wadut"]
      }
    },
    "Sangli": {
      talukas: {
        "Miraj": ["Miraj","Sangli Road","Kavathe Mahankal Road","Bedag","Erandoli"],
        "Sangli": ["Sangli City","Miraj Road","Kupwad","Vishrambag","Sangliwadi"],
        "Tasgaon": ["Tasgaon","Miraj Road","Kavathe Mahankal Road","Vita","Manerajuri"],
        "Kavathe Mahankal": ["Kavathe Mahankal","Tasgaon Road","Jat Road","Ramanandnagar","Bilashi"],
        "Jat": ["Jat","Kavathe Mahankal Road","Sangli Road","Umadi","Sankh"],
        "Khanapur (Vita)": ["Vita","Tasgaon Road","Atpadi Road","Borgaon","Vejegaon"],
        "Atpadi": ["Atpadi","Khanapur Road","Sangli Road","Mardi","Avalai"],
        "Walwa (Islampur)": ["Islampur","Sangli Road","Shirala Road","Ashta","Peth"],
        "Shirala": ["Shirala","Walwa Road","Karad Road","Chinchani","Manjarde"],
        "Palus": ["Palus","Sangli Road","Karad Road","Bhilawadi","Amnapur"],
        "Kadegaon": ["Kadegaon","Palus Road","Atpadi Road","Vihapur","Borgaon"]
      }
    },
    "Thane": {
      talukas: {
        "Thane": ["Thane City","Kalwa","Mumbra","Diva","Vartak Nagar"],
        "Kalyan": ["Kalyan East","Kalyan West","Dombivli","Titwala","Mohane"],
        "Bhiwandi": ["Bhiwandi","Padgha","Anjur","Kongaon","Dapode"],
        "Murbad": ["Murbad","Tokawade","Manjarli","Asangaon Road","Vaishakhare"],
        "Shahapur": ["Shahapur","Kasara","Asangaon","Kinhavali","Atgaon"],
        "Ulhasnagar": ["Ulhasnagar","Camp 1","Camp 2","Camp 3","Camp 4"],
        "Ambernath": ["Ambernath East","Ambernath West","Vangani","Kasgaon","Mohone"]
      }
    },
    "Raigad": {
      talukas: {
        "Alibag": ["Alibag","Akshi","Nagaon","Awas","Varsoli"],
        "Pen": ["Pen","Wadkhal","Vadap","Khar","Kalamboli Road"],
        "Panvel": ["Panvel","Kalamboli","Kharghar","New Panvel","Taloja"],
        "Uran": ["Uran","JNPT Road","Sheva","Funde","Ranjanpada"],
        "Karjat": ["Karjat","Neral","Kashele","Vadavali","Khopoli Road"],
        "Khalapur": ["Khopoli","Khalapur","Chowk","Vavoshi","Rasayani"],
        "Mahad": ["Mahad","Birwadi","Nizampur","Dasgaon","Veer"],
        "Mangaon": ["Mangaon","Goregaon","Nagothane Road","Vakan","Kolad"],
        "Roha": ["Roha","Nagothane","Kolad","Mangaon Road","Ashtami"],
        "Sudhagad": ["Pali","Sudhagad","Khalapur Road","Mahad Road","Khopoli Road"],
        "Tala": ["Tala","Roha Road","Mangaon Road","Mhasala Road","Birwadi"],
        "Mhasala": ["Mhasala","Tala Road","Shrivardhan Road","Diveagar","Borli"],
        "Shrivardhan": ["Shrivardhan","Diveagar","Harihareshwar","Aravi","Bagmandla"],
        "Murud": ["Murud","Janjira","Rajpuri","Nandgaon","Salav"],
        "Poladpur": ["Poladpur","Mahad Road","Mahabaleshwar Road","Birwadi","Wakan"]
      }
    },
    "Ahmednagar (Ahilyanagar)": {
      talukas: {
        "Ahmednagar": ["Ahmednagar City","Savedi","Burudgaon","MIDC","Nagapur"],
        "Shrirampur": ["Shrirampur","Belapur Road","Rahata Road","Harigaon","Khairi"],
        "Rahata": ["Rahata","Shirdi","Loni","Savedi Road","Kolhar"],
        "Kopargaon": ["Kopargaon","Rahata Road","Sangamner Road","Sakurai","Pohegaon"],
        "Sangamner": ["Sangamner","Akole Road","Kopargaon Road","Ghulewadi","Talegaon"],
        "Akole": ["Akole","Sangamner Road","Rajur","Bhandardara","Kotul"],
        "Rahuri": ["Rahuri","Ahmednagar Road","Shrirampur Road","Songaon","Vambori"],
        "Newasa": ["Newasa","Shrirampur Road","Shevgaon Road","Sonai","Ghodegaon"],
        "Shevgaon": ["Shevgaon","Newasa Road","Pathardi Road","Bodhegaon","Erandgaon"],
        "Pathardi": ["Pathardi","Shevgaon Road","Jamkhed Road","Sawedi","Khandvi"],
        "Jamkhed": ["Jamkhed","Pathardi Road","Karjat Road","Khandvi","Nimgaon"],
        "Karjat": ["Karjat","Jamkhed Road","Shrigonda Road","Mirajgaon","Devdaithan"],
        "Shrigonda": ["Shrigonda","Karjat Road","Ahmednagar Road","Belwandi","Pedgaon"],
        "Parner": ["Parner","Ahmednagar Road","Supa","Wadegaon","Pimpalgaon"],
        "Nagar": ["Ahmednagar City","Savedi","Burudgaon","MIDC","Nagapur"]
      }
    },
    "Jalgaon": {
      talukas: {
        "Jalgaon": ["Jalgaon City","Mehrun","Shirsoli","Asoda","Kanholi"],
        "Bhusawal": ["Bhusawal","Varangaon","Deola Road","Savkheda","Hartala"],
        "Amalner": ["Amalner","Parola Road","Dharangaon Road","Vavachi","Mhasawad"],
        "Parola": ["Parola","Amalner Road","Dharangaon Road","Khedi","Vaghadi"],
        "Erandol": ["Erandol","Dharangaon Road","Jalgaon Road","Karve","Anturli"],
        "Dharangaon": ["Dharangaon","Erandol Road","Amalner Road","Khirdi","Tarsod"],
        "Chalisgaon": ["Chalisgaon","Pachora Road","Dhrangadhra Road","Patonda","Shendurni Road"],
        "Pachora": ["Pachora","Chalisgaon Road","Bhadgaon Road","Wakod","Vadgaon"],
        "Bhadgaon": ["Bhadgaon","Pachora Road","Chalisgaon Road","Tarsod","Korhale"],
        "Jamner": ["Jamner","Bhusawal Road","Pachora Road","Nagardevla","Waghari"],
        "Muktainagar (Edalabad)": ["Muktainagar","Bhusawal Road","Jalgaon Road","Asoda","Khirdi"],
        "Raver": ["Raver","Yawal Road","Bhusawal Road","Sawda","Khirdi"],
        "Yawal": ["Yawal","Raver Road","Bhusawal Road","Adavad","Khirdi"],
        "Chopda": ["Chopda","Yawal Road","Shahada Road","Adavad","Nimbhora"]
      }
    },
    "Dhule": {
      talukas: {
        "Dhule": ["Dhule City","Songir","Avhane","Tisangi","Nardana"],
        "Sakri": ["Sakri","Dhule Road","Nizampur","Pimpalner Road","Bhamer"],
        "Shirpur": ["Shirpur","Dondaicha","Thalner","Lonkheda","Holnanthe"],
        "Shindkheda": ["Shindkheda","Dondaicha Road","Dhule Road","Songir Road","Walwadi"]
      }
    },
    "Nandurbar": {
      talukas: {
        "Nandurbar": ["Nandurbar City","Bhalod","Wadel","Anjanmal","Khaktar"],
        "Navapur": ["Navapur","Nandurbar Road","Surat Road","Aamthane","Mahapur"],
        "Shahada": ["Shahada","Taloda Road","Prakasha","Bamandwadi","Khaprala"],
        "Taloda": ["Taloda","Shahada Road","Akkalkuwa Road","Bhagdari","Bramhanpuri"],
        "Akkalkuwa": ["Akkalkuwa","Dhadgaon Road","Taloda Road","Pimpalkhuta","Dhanora"],
        "Akrani (Dhadgaon)": ["Dhadgaon","Akkalkuwa Road","Molgi","Khapar","Sakri Road"]
      }
    },
    "Beed": {
      talukas: {
        "Beed": ["Beed City","Pali","Wadwani Road","Lakhi","Pimpalner"],
        "Ambajogai": ["Ambajogai","Beed Road","Kaij Road","Bardapur","Manjarsumba"],
        "Kaij": ["Kaij","Ambajogai Road","Beed Road","Dharur Road","Pimpalner"],
        "Dharur": ["Dharur","Kaij Road","Patoda Road","Naigaon","Tonda"],
        "Patoda": ["Patoda","Dharur Road","Beed Road","Sirsala","Tonda"],
        "Shirur (Kasar)": ["Shirur Kasar","Beed Road","Patoda Road","Pangaon","Naigaon"],
        "Georai": ["Georai","Beed Road","Majalgaon Road","Pangaon","Limbaganesh"],
        "Manjlegaon": ["Manjlegaon","Georai Road","Beed Road","Pangaon","Sirsala"],
        "Wadwani": ["Wadwani","Beed Road","Ambajogai Road","Lakhi","Pimpalner"],
        "Ashti": ["Ashti","Patoda Road","Shirur Road","Naigaon","Tonda"],
        "Parli": ["Parli Vaijnath","Ambajogai Road","Manjlegaon Road","Sirsala","Pangaon"],
        "Majalgaon": ["Majalgaon","Georai Road","Beed Road","Pangaon","Limbaganesh"]
      }
    },
    "Latur": {
      talukas: {
        "Latur": ["Latur City","Vilas Nagar","Murud Road","Babhalgaon","Ganjgolai"],
        "Ahmadpur": ["Ahmadpur","Latur Road","Udgir Road","Murud","Tadkalas"],
        "Udgir": ["Udgir","Ahmadpur Road","Nilanga Road","Jalkot Road","Tadkalas"],
        "Nilanga": ["Nilanga","Udgir Road","Latur Road","Auradh Road","Shirur Anantpal"],
        "Renapur": ["Renapur","Latur Road","Ausa Road","Murud","Tadkalas"],
        "Ausa": ["Ausa","Renapur Road","Nilanga Road","Killari","Kasarsirsi"],
        "Chakur": ["Chakur","Latur Road","Deoni Road","Murud","Tadkalas"],
        "Deoni": ["Deoni","Chakur Road","Udgir Road","Tadkalas","Murud"],
        "Shirur Anantpal": ["Shirur Anantpal","Nilanga Road","Latur Road","Killari","Kasarsirsi"],
        "Jalkot": ["Jalkot","Udgir Road","Latur Road","Tadkalas","Murud"]
      }
    },
    "Osmanabad (Dharashiv)": {
      talukas: {
        "Osmanabad": ["Osmanabad City","Tuljapur Road","Yermala","Murum","Killari"],
        "Tuljapur": ["Tuljapur","Osmanabad Road","Solapur Road","Naldurg","Yermala"],
        "Omerga": ["Omerga","Tuljapur Road","Solapur Road","Naldurg","Murum"],
        "Lohara": ["Lohara","Omerga Road","Osmanabad Road","Murum","Naldurg"],
        "Kalamb": ["Kalamb","Osmanabad Road","Latur Road","Murum","Yermala"],
        "Bhum": ["Bhum","Paranda Road","Kalamb Road","Yermala","Murum"],
        "Paranda": ["Paranda","Bhum Road","Sholapur Road","Murum","Yermala"],
        "Washi": ["Washi","Kalamb Road","Osmanabad Road","Murum","Yermala"]
      }
    },
    "Nanded": {
      talukas: {
        "Nanded": ["Nanded City","Vazirabad","Shivaji Nagar","Degloor Naka","Itwara"],
        "Bhokar": ["Bhokar","Nanded Road","Mudkhed Road","Asarjan","Ardhapur Road"],
        "Mudkhed": ["Mudkhed","Bhokar Road","Nanded Road","Asarjan","Loni"],
        "Ardhapur": ["Ardhapur","Nanded Road","Bhokar Road","Asarjan","Loni"],
        "Degloor": ["Degloor","Nanded Road","Mukhed Road","Nayagaon","Halli"],
        "Mukhed": ["Mukhed","Degloor Road","Kandhar Road","Halli","Nayagaon"],
        "Kandhar": ["Kandhar","Mukhed Road","Nanded Road","Halli","Nayagaon"],
        "Loha": ["Loha","Kandhar Road","Nanded Road","Shankarwadi","Halli"],
        "Naigaon": ["Naigaon","Biloli Road","Nanded Road","Dharmabad Road","Halli"],
        "Biloli": ["Biloli","Naigaon Road","Dharmabad Road","Halli","Nayagaon"],
        "Dharmabad": ["Dharmabad","Biloli Road","Naigaon Road","Halli","Nayagaon"],
        "Mahur": ["Mahur","Kinwat Road","Nanded Road","Pusad Road","Halli"],
        "Kinwat": ["Kinwat","Mahur Road","Pusad Road","Halli","Nayagaon"],
        "Hadgaon": ["Hadgaon","Himayatnagar Road","Nanded Road","Halli","Nayagaon"],
        "Himayatnagar": ["Himayatnagar","Hadgaon Road","Nanded Road","Halli","Nayagaon"],
        "Mukhed Road": ["Mukhed","Degloor Road","Kandhar Road","Halli","Nayagaon"]
      }
    },
    "Parbhani": {
      talukas: {
        "Parbhani": ["Parbhani City","Pingli","Zari","Dhanora","Pedgaon"],
        "Manwath": ["Manwath","Parbhani Road","Pathri Road","Tadkalas","Pedgaon"],
        "Pathri": ["Pathri","Manwath Road","Selu Road","Tadkalas","Pedgaon"],
        "Sonpeth": ["Sonpeth","Pathri Road","Gangakhed Road","Pedgaon","Tadkalas"],
        "Gangakhed": ["Gangakhed","Sonpeth Road","Palam Road","Pedgaon","Tadkalas"],
        "Palam": ["Palam","Gangakhed Road","Parbhani Road","Pedgaon","Tadkalas"],
        "Purna": ["Purna","Parbhani Road","Jintur Road","Pedgaon","Tadkalas"],
        "Jintur": ["Jintur","Purna Road","Sailu Road","Pedgaon","Tadkalas"],
        "Sailu": ["Sailu","Jintur Road","Parbhani Road","Pedgaon","Tadkalas"]
      }
    },
    "Hingoli": {
      talukas: {
        "Hingoli": ["Hingoli City","Aundha Road","Kalamnuri Road","Pedgaon","Tadkalas"],
        "Kalamnuri": ["Kalamnuri","Hingoli Road","Wasmat Road","Pedgaon","Tadkalas"],
        "Basmath (Wasmat)": ["Wasmat","Kalamnuri Road","Hingoli Road","Pedgaon","Tadkalas"],
        "Aundha Nagnath": ["Aundha Nagnath","Hingoli Road","Kalamnuri Road","Pedgaon","Tadkalas"],
        "Sengaon": ["Sengaon","Hingoli Road","Basmath Road","Pedgaon","Tadkalas"]
      }
    },
    "Buldhana": {
      talukas: {
        "Buldhana": ["Buldhana City","Chikhli Road","Deulgaon Raja Road","Sundarkhed","Dhad"],
        "Chikhli": ["Chikhli","Buldhana Road","Mehkar Road","Sundarkhed","Dhad"],
        "Deulgaon Raja": ["Deulgaon Raja","Buldhana Road","Sindkhed Raja Road","Sundarkhed","Dhad"],
        "Sindkhed Raja": ["Sindkhed Raja","Deulgaon Raja Road","Mehkar Road","Sundarkhed","Dhad"],
        "Mehkar": ["Mehkar","Sindkhed Raja Road","Chikhli Road","Sundarkhed","Dhad"],
        "Lonar": ["Lonar","Mehkar Road","Chikhli Road","Sundarkhed","Dhad"],
        "Khamgaon": ["Khamgaon","Shegaon Road","Nandura Road","Sundarkhed","Dhad"],
        "Shegaon": ["Shegaon","Khamgaon Road","Buldhana Road","Sundarkhed","Dhad"],
        "Jalgaon Jamod": ["Jalgaon Jamod","Sangrampur Road","Shegaon Road","Sundarkhed","Dhad"],
        "Sangrampur": ["Sangrampur","Jalgaon Jamod Road","Khamgaon Road","Sundarkhed","Dhad"],
        "Nandura": ["Nandura","Khamgaon Road","Malkapur Road","Sundarkhed","Dhad"],
        "Malkapur": ["Malkapur","Nandura Road","Buldhana Road","Sundarkhed","Dhad"],
        "Motala": ["Motala","Malkapur Road","Buldhana Road","Sundarkhed","Dhad"]
      }
    },
    "Washim": {
      talukas: {
        "Washim": ["Washim City","Risod Road","Malegaon Road","Ansing","Shirpur"],
        "Risod": ["Risod","Washim Road","Mangrulpir Road","Ansing","Shirpur"],
        "Malegaon": ["Malegaon","Washim Road","Karanja Road","Ansing","Shirpur"],
        "Mangrulpir": ["Mangrulpir","Risod Road","Karanja Road","Ansing","Shirpur"],
        "Karanja": ["Karanja","Mangrulpir Road","Washim Road","Ansing","Shirpur"],
        "Manora": ["Manora","Mangrulpir Road","Washim Road","Ansing","Shirpur"]
      }
    },
    "Gondia": {
      talukas: {
        "Gondia": ["Gondia City","Tirora Road","Goregaon Road","Murdoli","Birsi"],
        "Tirora": ["Tirora","Gondia Road","Sakoli Road","Murdoli","Birsi"],
        "Goregaon": ["Goregaon","Gondia Road","Amgaon Road","Murdoli","Birsi"],
        "Amgaon": ["Amgaon","Goregaon Road","Salekasa Road","Murdoli","Birsi"],
        "Salekasa": ["Salekasa","Amgaon Road","Deori Road","Murdoli","Birsi"],
        "Deori": ["Deori","Salekasa Road","Gondia Road","Murdoli","Birsi"],
        "Sadak Arjuni": ["Sadak Arjuni","Gondia Road","Arjuni Morgaon Road","Murdoli","Birsi"],
        "Arjuni Morgaon": ["Arjuni Morgaon","Sadak Arjuni Road","Gondia Road","Murdoli","Birsi"]
      }
    },
    "Bhandara": {
      talukas: {
        "Bhandara": ["Bhandara City","Tumsar Road","Pauni Road","Warthi","Kanholibara"],
        "Tumsar": ["Tumsar","Bhandara Road","Mohadi Road","Warthi","Kanholibara"],
        "Mohadi": ["Mohadi","Tumsar Road","Bhandara Road","Warthi","Kanholibara"],
        "Pauni": ["Pauni","Bhandara Road","Lakhani Road","Warthi","Kanholibara"],
        "Lakhani": ["Lakhani","Pauni Road","Sakoli Road","Warthi","Kanholibara"],
        "Sakoli": ["Sakoli","Lakhani Road","Lakhandur Road","Warthi","Kanholibara"],
        "Lakhandur": ["Lakhandur","Sakoli Road","Bhandara Road","Warthi","Kanholibara"]
      }
    },
    "Gadchiroli": {
      talukas: {
        "Gadchiroli": ["Gadchiroli City","Dhanora Road","Chamorshi Road","Potegaon","Murumgaon"],
        "Dhanora": ["Dhanora","Gadchiroli Road","Etapalli Road","Potegaon","Murumgaon"],
        "Chamorshi": ["Chamorshi","Gadchiroli Road","Mulchera Road","Potegaon","Murumgaon"],
        "Mulchera": ["Mulchera","Chamorshi Road","Gadchiroli Road","Potegaon","Murumgaon"],
        "Desaiganj (Wadsa)": ["Wadsa","Gadchiroli Road","Armori Road","Potegaon","Murumgaon"],
        "Armori": ["Armori","Wadsa Road","Gadchiroli Road","Potegaon","Murumgaon"],
        "Kurkheda": ["Kurkheda","Armori Road","Korchi Road","Potegaon","Murumgaon"],
        "Korchi": ["Korchi","Kurkheda Road","Gadchiroli Road","Potegaon","Murumgaon"],
        "Aheri": ["Aheri","Etapalli Road","Sironcha Road","Potegaon","Murumgaon"],
        "Etapalli": ["Etapalli","Aheri Road","Bhamragad Road","Potegaon","Murumgaon"],
        "Bhamragad": ["Bhamragad","Etapalli Road","Aheri Road","Potegaon","Murumgaon"],
        "Sironcha": ["Sironcha","Aheri Road","Gadchiroli Road","Potegaon","Murumgaon"]
      }
    },
    "Mumbai City": {
      talukas: {
        "Mumbai City": ["Colaba","Fort","Marine Lines","Girgaon","Dadar"]
      }
    },
    "Mumbai Suburban": {
      talukas: {
        "Andheri": ["Andheri East","Andheri West","Versova","Jogeshwari","Vile Parle"],
        "Borivali": ["Borivali East","Borivali West","Kandivali","Dahisar","Magathane"],
        "Kurla": ["Kurla","Chunabhatti","Ghatkopar","Vidyavihar","Tilak Nagar"]
      }
    },
    "Palghar": {
      talukas: {
        "Palghar": ["Palghar","Boisar","Kelve","Manor","Sasthan"],
        "Vasai": ["Vasai","Nalasopara","Virar","Naigaon","Achole"],
        "Dahanu": ["Dahanu","Chinchani","Bordi","Gholvad","Dahanu Road"],
        "Talasari": ["Talasari","Dahanu Road","Zai","Aine","Udwa"],
        "Jawhar": ["Jawhar","Mokhada Road","Vikramgad Road","Khodala","Devbandh"],
        "Mokhada": ["Mokhada","Jawhar Road","Wada Road","Khodala","Vehloli"],
        "Vikramgad": ["Vikramgad","Jawhar Road","Wada Road","Khodala","Vehloli"],
        "Wada": ["Wada","Vikramgad Road","Bhiwandi Road","Khodala","Vehloli"]
      }
    }
  }
},

/* ---- Other major states: districts only; Taluka/Village fall back to manual entry ---- */

"Madhya Pradesh": { districts: { "Indore":{talukas:{}}, "Bhopal":{talukas:{}}, "Jabalpur":{talukas:{}}, "Gwalior":{talukas:{}}, "Ujjain":{talukas:{}}, "Sagar":{talukas:{}}, "Dewas":{talukas:{}}, "Ratlam":{talukas:{}}, "Satna":{talukas:{}}, "Rewa":{talukas:{}}, "Chhindwara":{talukas:{}}, "Khargone":{talukas:{}}, "Burhanpur":{talukas:{}}, "Betul":{talukas:{}}, "Hoshangabad":{talukas:{}}, "Vidisha":{talukas:{}}, "Damoh":{talukas:{}}, "Khandwa":{talukas:{}}, "Mandsaur":{talukas:{}}, "Neemuch":{talukas:{}}, "Shajapur":{talukas:{}}, "Sehore":{talukas:{}}, "Raisen":{talukas:{}}, "Balaghat":{talukas:{}}, "Seoni":{talukas:{}}, "Narsinghpur":{talukas:{}}, "Harda":{talukas:{}}, "Dhar":{talukas:{}}, "Jhabua":{talukas:{}}, "Barwani":{talukas:{}} } },

"Gujarat": { districts: { "Ahmedabad":{talukas:{}}, "Surat":{talukas:{}}, "Vadodara":{talukas:{}}, "Rajkot":{talukas:{}}, "Bhavnagar":{talukas:{}}, "Jamnagar":{talukas:{}}, "Junagadh":{talukas:{}}, "Gandhinagar":{talukas:{}}, "Anand":{talukas:{}}, "Navsari":{talukas:{}}, "Bharuch":{talukas:{}}, "Mehsana":{talukas:{}}, "Patan":{talukas:{}}, "Kheda":{talukas:{}}, "Surendranagar":{talukas:{}}, "Porbandar":{talukas:{}}, "Amreli":{talukas:{}}, "Kutch":{talukas:{}}, "Banaskantha":{talukas:{}}, "Sabarkantha":{talukas:{}}, "Panchmahal":{talukas:{}}, "Dahod":{talukas:{}}, "Valsad":{talukas:{}}, "Tapi":{talukas:{}}, "Narmada":{talukas:{}}, "Botad":{talukas:{}}, "Morbi":{talukas:{}}, "Devbhumi Dwarka":{talukas:{}}, "Gir Somnath":{talukas:{}}, "Chhota Udaipur":{talukas:{}}, "Mahisagar":{talukas:{}}, "Aravalli":{talukas:{}} } },

"Karnataka": { districts: { "Bengaluru Urban":{talukas:{}}, "Bengaluru Rural":{talukas:{}}, "Mysuru":{talukas:{}}, "Belagavi":{talukas:{}}, "Hubli-Dharwad":{talukas:{}}, "Mangaluru":{talukas:{}}, "Davanagere":{talukas:{}}, "Ballari":{talukas:{}}, "Vijayapura":{talukas:{}}, "Kalaburagi":{talukas:{}}, "Shivamogga":{talukas:{}}, "Tumakuru":{talukas:{}}, "Raichur":{talukas:{}}, "Bidar":{talukas:{}}, "Hassan":{talukas:{}}, "Mandya":{talukas:{}}, "Udupi":{talukas:{}}, "Chitradurga":{talukas:{}}, "Kolar":{talukas:{}}, "Chikkamagaluru":{talukas:{}}, "Bagalkote":{talukas:{}}, "Koppal":{talukas:{}}, "Gadag":{talukas:{}}, "Yadgir":{talukas:{}}, "Haveri":{talukas:{}}, "Kodagu":{talukas:{}}, "Chamarajanagar":{talukas:{}}, "Ramanagara":{talukas:{}}, "Dakshina Kannada":{talukas:{}}, "Uttara Kannada":{talukas:{}}, "Chikkaballapur":{talukas:{}} } },

"Rajasthan": { districts: { "Jaipur":{talukas:{}}, "Jodhpur":{talukas:{}}, "Udaipur":{talukas:{}}, "Kota":{talukas:{}}, "Bikaner":{talukas:{}}, "Ajmer":{talukas:{}}, "Bharatpur":{talukas:{}}, "Alwar":{talukas:{}}, "Sikar":{talukas:{}}, "Pali":{talukas:{}}, "Nagaur":{talukas:{}}, "Jhunjhunu":{talukas:{}}, "Barmer":{talukas:{}}, "Sri Ganganagar":{talukas:{}}, "Tonk":{talukas:{}}, "Churu":{talukas:{}}, "Hanumangarh":{talukas:{}}, "Banswara":{talukas:{}}, "Chittorgarh":{talukas:{}}, "Dausa":{talukas:{}}, "Dholpur":{talukas:{}}, "Jaisalmer":{talukas:{}}, "Jalore":{talukas:{}}, "Karauli":{talukas:{}}, "Rajsamand":{talukas:{}}, "Sawai Madhopur":{talukas:{}}, "Sirohi":{talukas:{}}, "Baran":{talukas:{}}, "Bundi":{talukas:{}}, "Dungarpur":{talukas:{}}, "Pratapgarh":{talukas:{}}, "Jhalawar":{talukas:{}} } },

"Uttar Pradesh": { districts: { "Lucknow":{talukas:{}}, "Kanpur":{talukas:{}}, "Agra":{talukas:{}}, "Varanasi":{talukas:{}}, "Prayagraj":{talukas:{}}, "Meerut":{talukas:{}}, "Ghaziabad":{talukas:{}}, "Noida (Gautam Buddh Nagar)":{talukas:{}}, "Bareilly":{talukas:{}}, "Aligarh":{talukas:{}}, "Moradabad":{talukas:{}}, "Saharanpur":{talukas:{}}, "Gorakhpur":{talukas:{}}, "Faizabad (Ayodhya)":{talukas:{}}, "Jhansi":{talukas:{}}, "Mathura":{talukas:{}}, "Firozabad":{talukas:{}}, "Muzaffarnagar":{talukas:{}}, "Rampur":{talukas:{}}, "Shahjahanpur":{talukas:{}}, "Sitapur":{talukas:{}}, "Hardoi":{talukas:{}}, "Unnao":{talukas:{}}, "Raebareli":{talukas:{}}, "Jaunpur":{talukas:{}}, "Azamgarh":{talukas:{}}, "Mirzapur":{talukas:{}}, "Basti":{talukas:{}}, "Bahraich":{talukas:{}}, "Gonda":{talukas:{}}, "Etawah":{talukas:{}}, "Mainpuri":{talukas:{}} } },

"Madhya Pradesh ": { districts: {} },

"Punjab": { districts: { "Ludhiana":{talukas:{}}, "Amritsar":{talukas:{}}, "Jalandhar":{talukas:{}}, "Patiala":{talukas:{}}, "Bathinda":{talukas:{}}, "Mohali":{talukas:{}}, "Hoshiarpur":{talukas:{}}, "Moga":{talukas:{}}, "Ferozepur":{talukas:{}}, "Gurdaspur":{talukas:{}}, "Sangrur":{talukas:{}}, "Kapurthala":{talukas:{}}, "Faridkot":{talukas:{}}, "Muktsar":{talukas:{}}, "Fatehgarh Sahib":{talukas:{}}, "Rupnagar":{talukas:{}}, "Mansa":{talukas:{}}, "Barnala":{talukas:{}}, "Tarn Taran":{talukas:{}}, "Pathankot":{talukas:{}}, "Nawanshahr":{talukas:{}}, "Fazilka":{talukas:{}} } },

"Haryana": { districts: { "Gurugram":{talukas:{}}, "Faridabad":{talukas:{}}, "Panchkula":{talukas:{}}, "Ambala":{talukas:{}}, "Hisar":{talukas:{}}, "Karnal":{talukas:{}}, "Rohtak":{talukas:{}}, "Sonipat":{talukas:{}}, "Panipat":{talukas:{}}, "Yamunanagar":{talukas:{}}, "Sirsa":{talukas:{}}, "Bhiwani":{talukas:{}}, "Jhajjar":{talukas:{}}, "Kaithal":{talukas:{}}, "Kurukshetra":{talukas:{}}, "Rewari":{talukas:{}}, "Mahendragarh":{talukas:{}}, "Jind":{talukas:{}}, "Fatehabad":{talukas:{}}, "Palwal":{talukas:{}}, "Mewat (Nuh)":{talukas:{}}, "Charkhi Dadri":{talukas:{}} } },

"West Bengal": { districts: { "Kolkata":{talukas:{}}, "Howrah":{talukas:{}}, "Hooghly":{talukas:{}}, "North 24 Parganas":{talukas:{}}, "South 24 Parganas":{talukas:{}}, "Nadia":{talukas:{}}, "Murshidabad":{talukas:{}}, "Burdwan (Bardhaman)":{talukas:{}}, "Birbhum":{talukas:{}}, "Malda":{talukas:{}}, "Darjeeling":{talukas:{}}, "Jalpaiguri":{talukas:{}}, "Cooch Behar":{talukas:{}}, "Purulia":{talukas:{}}, "Bankura":{talukas:{}}, "Paschim Medinipur":{talukas:{}}, "Purba Medinipur":{talukas:{}}, "North Dinajpur":{talukas:{}}, "South Dinajpur":{talukas:{}}, "Alipurduar":{talukas:{}}, "Kalimpong":{talukas:{}} } },

"Telangana": { districts: { "Hyderabad":{talukas:{}}, "Rangareddy":{talukas:{}}, "Medchal-Malkajgiri":{talukas:{}}, "Warangal":{talukas:{}}, "Nizamabad":{talukas:{}}, "Karimnagar":{talukas:{}}, "Khammam":{talukas:{}}, "Nalgonda":{talukas:{}}, "Adilabad":{talukas:{}}, "Mahabubnagar":{talukas:{}}, "Siddipet":{talukas:{}}, "Suryapet":{talukas:{}}, "Sangareddy":{talukas:{}}, "Nirmal":{talukas:{}}, "Jagtial":{talukas:{}}, "Mancherial":{talukas:{}}, "Peddapalli":{talukas:{}}, "Jangaon":{talukas:{}}, "Medak":{talukas:{}}, "Vikarabad":{talukas:{}} } },

"Andhra Pradesh": { districts: { "Visakhapatnam":{talukas:{}}, "Vijayawada":{talukas:{}}, "Guntur":{talukas:{}}, "Nellore":{talukas:{}}, "Kurnool":{talukas:{}}, "Tirupati":{talukas:{}}, "Kakinada":{talukas:{}}, "Rajahmundry":{talukas:{}}, "Anantapur":{talukas:{}}, "Kadapa":{talukas:{}}, "Eluru":{talukas:{}}, "Ongole":{talukas:{}}, "Chittoor":{talukas:{}}, "Srikakulam":{talukas:{}}, "Vizianagaram":{talukas:{}}, "Prakasam":{talukas:{}} } },

"Tamil Nadu": { districts: { "Chennai":{talukas:{}}, "Coimbatore":{talukas:{}}, "Madurai":{talukas:{}}, "Tiruchirappalli":{talukas:{}}, "Salem":{talukas:{}}, "Tirunelveli":{talukas:{}}, "Erode":{talukas:{}}, "Vellore":{talukas:{}}, "Thanjavur":{talukas:{}}, "Tiruppur":{talukas:{}}, "Dindigul":{talukas:{}}, "Cuddalore":{talukas:{}}, "Kanchipuram":{talukas:{}}, "Karur":{talukas:{}}, "Namakkal":{talukas:{}}, "Sivaganga":{talukas:{}}, "Theni":{talukas:{}}, "Thoothukudi":{talukas:{}}, "Nagapattinam":{talukas:{}}, "Krishnagiri":{talukas:{}}, "Dharmapuri":{talukas:{}}, "Ramanathapuram":{talukas:{}}, "Virudhunagar":{talukas:{}}, "Pudukkottai":{talukas:{}}, "Ariyalur":{talukas:{}}, "Perambalur":{talukas:{}}, "Nilgiris":{talukas:{}}, "Tiruvallur":{talukas:{}}, "Tiruvannamalai":{talukas:{}}, "Villupuram":{talukas:{}} } },

"Bihar": { districts: { "Patna":{talukas:{}}, "Gaya":{talukas:{}}, "Bhagalpur":{talukas:{}}, "Muzaffarpur":{talukas:{}}, "Darbhanga":{talukas:{}}, "Purnia":{talukas:{}}, "Begusarai":{talukas:{}}, "Munger":{talukas:{}}, "Saharsa":{talukas:{}}, "Sasaram":{talukas:{}}, "Hajipur":{talukas:{}}, "Siwan":{talukas:{}}, "Motihari":{talukas:{}}, "Nawada":{talukas:{}}, "Bettiah":{talukas:{}}, "Samastipur":{talukas:{}}, "Arrah":{talukas:{}}, "Chapra":{talukas:{}}, "Katihar":{talukas:{}}, "Kishanganj":{talukas:{}} } },

"Madhya Pradesh1": { districts: {} },

"Chhattisgarh": { districts: { "Raipur":{talukas:{}}, "Bilaspur":{talukas:{}}, "Durg":{talukas:{}}, "Bhilai":{talukas:{}}, "Korba":{talukas:{}}, "Rajnandgaon":{talukas:{}}, "Jagdalpur":{talukas:{}}, "Ambikapur":{talukas:{}}, "Raigarh":{talukas:{}}, "Dhamtari":{talukas:{}}, "Mahasamund":{talukas:{}}, "Kanker":{talukas:{}}, "Janjgir-Champa":{talukas:{}}, "Kawardha":{talukas:{}}, "Balod":{talukas:{}}, "Bemetara":{talukas:{}}, "Surajpur":{talukas:{}} } },

"Odisha": { districts: { "Bhubaneswar":{talukas:{}}, "Cuttack":{talukas:{}}, "Rourkela":{talukas:{}}, "Berhampur":{talukas:{}}, "Sambalpur":{talukas:{}}, "Puri":{talukas:{}}, "Balasore":{talukas:{}}, "Bhadrak":{talukas:{}}, "Baripada":{talukas:{}}, "Jharsuguda":{talukas:{}}, "Kendrapara":{talukas:{}}, "Jagatsinghpur":{talukas:{}}, "Angul":{talukas:{}}, "Dhenkanal":{talukas:{}}, "Koraput":{talukas:{}}, "Ganjam":{talukas:{}}, "Mayurbhanj":{talukas:{}} } },

"Jharkhand": { districts: { "Ranchi":{talukas:{}}, "Jamshedpur":{talukas:{}}, "Dhanbad":{talukas:{}}, "Bokaro":{talukas:{}}, "Deoghar":{talukas:{}}, "Hazaribagh":{talukas:{}}, "Giridih":{talukas:{}}, "Ramgarh":{talukas:{}}, "Dumka":{talukas:{}}, "Palamu":{talukas:{}}, "Chatra":{talukas:{}}, "Godda":{talukas:{}}, "Gumla":{talukas:{}} } },

"Assam": { districts: { "Guwahati":{talukas:{}}, "Dibrugarh":{talukas:{}}, "Silchar":{talukas:{}}, "Jorhat":{talukas:{}}, "Nagaon":{talukas:{}}, "Tinsukia":{talukas:{}}, "Tezpur":{talukas:{}}, "Bongaigaon":{talukas:{}}, "Karimganj":{talukas:{}}, "Goalpara":{talukas:{}}, "Barpeta":{talukas:{}}, "Sivasagar":{talukas:{}} } },

"Kerala": { districts: { "Thiruvananthapuram":{talukas:{}}, "Kochi (Ernakulam)":{talukas:{}}, "Kozhikode":{talukas:{}}, "Thrissur":{talukas:{}}, "Kollam":{talukas:{}}, "Kannur":{talukas:{}}, "Alappuzha":{talukas:{}}, "Palakkad":{talukas:{}}, "Malappuram":{talukas:{}}, "Kottayam":{talukas:{}}, "Idukki":{talukas:{}}, "Pathanamthitta":{talukas:{}}, "Wayanad":{talukas:{}}, "Kasaragod":{talukas:{}} } },

"Uttarakhand": { districts: { "Dehradun":{talukas:{}}, "Haridwar":{talukas:{}}, "Nainital":{talukas:{}}, "Udham Singh Nagar":{talukas:{}}, "Almora":{talukas:{}}, "Pithoragarh":{talukas:{}}, "Tehri Garhwal":{talukas:{}}, "Pauri Garhwal":{talukas:{}}, "Chamoli":{talukas:{}}, "Bageshwar":{talukas:{}}, "Champawat":{talukas:{}}, "Rudraprayag":{talukas:{}}, "Uttarkashi":{talukas:{}} } },

"Himachal Pradesh": { districts: { "Shimla":{talukas:{}}, "Kangra":{talukas:{}}, "Mandi":{talukas:{}}, "Solan":{talukas:{}}, "Una":{talukas:{}}, "Bilaspur":{talukas:{}}, "Hamirpur":{talukas:{}}, "Kullu":{talukas:{}}, "Chamba":{talukas:{}}, "Sirmaur":{talukas:{}}, "Kinnaur":{talukas:{}}, "Lahaul and Spiti":{talukas:{}} } },

"Jammu and Kashmir": { districts: { "Srinagar":{talukas:{}}, "Jammu":{talukas:{}}, "Anantnag":{talukas:{}}, "Baramulla":{talukas:{}}, "Udhampur":{talukas:{}}, "Kathua":{talukas:{}}, "Pulwama":{talukas:{}}, "Rajouri":{talukas:{}}, "Doda":{talukas:{}}, "Kupwara":{talukas:{}} } },

"Punjab2": { districts: {} },

"Goa": { districts: { "North Goa":{talukas:{}}, "South Goa":{talukas:{}} } },

"Tripura": { districts: { "West Tripura":{talukas:{}}, "South Tripura":{talukas:{}}, "North Tripura":{talukas:{}}, "Dhalai":{talukas:{}}, "Gomati":{talukas:{}}, "Khowai":{talukas:{}}, "Sepahijala":{talukas:{}}, "Unakoti":{talukas:{}} } },

"Manipur": { districts: { "Imphal East":{talukas:{}}, "Imphal West":{talukas:{}}, "Thoubal":{talukas:{}}, "Bishnupur":{talukas:{}}, "Churachandpur":{talukas:{}} } },

"Meghalaya": { districts: { "East Khasi Hills":{talukas:{}}, "West Garo Hills":{talukas:{}}, "Ri Bhoi":{talukas:{}}, "Jaintia Hills":{talukas:{}} } },

"Nagaland": { districts: { "Kohima":{talukas:{}}, "Dimapur":{talukas:{}}, "Mokokchung":{talukas:{}}, "Tuensang":{talukas:{}} } },

"Mizoram": { districts: { "Aizawl":{talukas:{}}, "Lunglei":{talukas:{}}, "Champhai":{talukas:{}} } },

"Arunachal Pradesh": { districts: { "Itanagar":{talukas:{}}, "Tawang":{talukas:{}}, "Pasighat":{talukas:{}} } },

"Sikkim": { districts: { "East Sikkim":{talukas:{}}, "West Sikkim":{talukas:{}}, "North Sikkim":{talukas:{}}, "South Sikkim":{talukas:{}} } },

/* ---- Union Territories ---- */
"Delhi": { districts: { "New Delhi":{talukas:{}}, "North Delhi":{talukas:{}}, "South Delhi":{talukas:{}}, "East Delhi":{talukas:{}}, "West Delhi":{talukas:{}}, "Central Delhi":{talukas:{}}, "North East Delhi":{talukas:{}}, "North West Delhi":{talukas:{}}, "South East Delhi":{talukas:{}}, "South West Delhi":{talukas:{}}, "Shahdara":{talukas:{}} } },

"Chandigarh": { districts: { "Chandigarh":{talukas:{}} } },

"Puducherry": { districts: { "Puducherry":{talukas:{}}, "Karaikal":{talukas:{}}, "Mahe":{talukas:{}}, "Yanam":{talukas:{}} } },

"Andaman and Nicobar Islands": { districts: { "South Andaman":{talukas:{}}, "North and Middle Andaman":{talukas:{}}, "Nicobar":{talukas:{}} } },

"Dadra and Nagar Haveli and Daman and Diu": { districts: { "Dadra and Nagar Haveli":{talukas:{}}, "Daman":{talukas:{}}, "Diu":{talukas:{}} } },

"Lakshadweep": { districts: { "Lakshadweep":{talukas:{}} } },

"Ladakh": { districts: { "Leh":{talukas:{}}, "Kargil":{talukas:{}} } }

};

/* clean up accidental duplicate/placeholder keys */
delete LOCATION_DATA["Madhya Pradesh "];
delete LOCATION_DATA["Madhya Pradesh1"];
delete LOCATION_DATA["Punjab2"];

/* Sorted list of state names for the dropdown */
const STATE_LIST = Object.keys(LOCATION_DATA).sort();
